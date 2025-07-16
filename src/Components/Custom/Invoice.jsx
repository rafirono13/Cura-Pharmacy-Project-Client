import React, { useState } from 'react';
import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { Printer, Loader2 } from 'lucide-react';
import logo from '../../assets/Logo.png';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const Invoice = () => {
  const { paymentId } = useParams();
  const axiosSecure = useAxiosSecure();
  const [isDownloading, setIsDownloading] = useState(false);

  const { data: payment, isLoading } = useQuery({
    queryKey: ['payment', paymentId],
    queryFn: async () => {
      const { data } = await axiosSecure.get(`/payments/${paymentId}`);
      return data;
    },
    enabled: !!paymentId,
  });

  const handleDownloadPdf = () => {
    // This logic is untouched as it's not related to display
    if (!payment) return;
    setIsDownloading(true);

    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Cura Pharmacy', 14, 22);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Your Health, Our Priority', 14, 28);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('INVOICE', 200, 22, { align: 'right' });
    doc.setFontSize(10);
    doc.text(
      `Date: ${new Date(payment.createdAt).toLocaleDateString('en-GB')}`,
      200,
      28,
      { align: 'right' },
    );
    doc.text(`Transaction ID: ${payment.transactionId}`, 200, 34, {
      align: 'right',
    });
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Billed To:', 14, 50);
    doc.setFont('helvetica', 'normal');
    doc.text(payment.userEmail, 14, 56);
    autoTable(doc, {
      startY: 65,
      head: [['Item', 'Quantity', 'Unit Price', 'Total']],
      body: payment.items.map((item) => [
        item.name,
        item.quantity,
        `BDT ${item.price.toFixed(2)}`,
        `BDT ${(item.price * item.quantity).toFixed(2)}`,
      ]),
      headStyles: { fillColor: [54, 54, 54] },
      theme: 'grid',
    });
    const finalY = doc.lastAutoTable.finalY;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Grand Total:', 140, finalY + 15, { align: 'right' });
    doc.text(`BDT ${payment.amount.toFixed(2)}`, 200, finalY + 15, {
      align: 'right',
    });
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text('Thank you for your purchase!', 105, finalY + 30, {
      align: 'center',
    });
    doc.save(`invoice-${payment.transactionId || paymentId}.pdf`);
    setIsDownloading(false);
  };

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  if (!payment) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold">Invoice Not Found</h2>
        <p>Could not find payment details for this transaction.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl rounded-lg border bg-white p-4 shadow-lg sm:p-8">
        <div className="bg-white p-4 sm:p-8">
          {/* --- Responsive Header --- */}
          <header className="flex flex-col items-start gap-4 border-b pb-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <img
                src={logo}
                alt="Cura Logo"
                className="h-12 w-12 sm:h-16 sm:w-16"
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  Cura Pharmacy
                </h1>
                <p className="text-gray-500">Your Health, Our Priority</p>
              </div>
            </div>
            <div className="w-full text-left sm:w-auto sm:text-right">
              <h2 className="text-3xl font-bold text-gray-700 uppercase sm:text-4xl">
                Invoice
              </h2>
              <p className="text-sm text-gray-500">
                <strong>Date:</strong>{' '}
                {new Date(payment.createdAt).toLocaleDateString('en-GB')}
              </p>
              <p className="text-sm text-gray-500">
                <strong>Transaction ID:</strong> {payment.transactionId}
              </p>
            </div>
          </header>

          <main className="mt-8">
            <div className="mb-8">
              <h3 className="mb-2 text-xl font-semibold">Billed To:</h3>
              <p className="text-gray-700">{payment.userEmail}</p>
            </div>

            {/* --- Desktop View: Table (Hidden on small screens) --- */}
            <div className="hidden overflow-x-auto sm:block">
              <table className="min-w-full text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-4 font-semibold">Item</th>
                    <th className="p-4 text-center font-semibold">Quantity</th>
                    <th className="p-4 text-right font-semibold">Unit Price</th>
                    <th className="p-4 text-right font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {payment.items.map((item) => (
                    <tr key={item.medicineId} className="border-b">
                      <td className="p-4">{item.name}</td>
                      <td className="p-4 text-center">{item.quantity}</td>
                      <td className="p-4 text-right font-mono">
                        ৳{item.price.toFixed(2)}
                      </td>
                      <td className="p-4 text-right font-mono">
                        ৳{(item.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* --- Mobile View: List (Visible only on small screens) --- */}
            <div className="space-y-3 sm:hidden">
              <h4 className="font-semibold">Items</h4>
              {payment.items.map((item) => (
                <div key={item.medicineId} className="rounded-md border p-3">
                  <p className="font-semibold text-gray-800">{item.name}</p>
                  <div className="mt-1 flex justify-between text-sm text-gray-600">
                    <span>
                      {item.quantity} x{' '}
                      <span className="font-mono">
                        ৳{item.price.toFixed(2)}
                      </span>
                    </span>
                    <span className="font-mono font-semibold text-gray-800">
                      ৳{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <div className="w-full max-w-xs space-y-2">
                <div className="flex justify-between font-semibold">
                  <span>Grand Total</span>
                  <span className="font-mono text-xl">
                    ৳{payment.amount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </main>

          <footer className="mt-12 border-t pt-8 text-center text-gray-500">
            <p>Thank you for your purchase!</p>
            <p>Cura Pharmacy | Dhaka, Bangladesh</p>
          </footer>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            className="btn bg-lime-300 text-gray-900 hover:bg-lime-400 disabled:bg-gray-300"
          >
            {isDownloading ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Printer size={18} className="mr-2" />
            )}
            {isDownloading ? 'Generating PDF...' : 'Download PDF'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Invoice;
