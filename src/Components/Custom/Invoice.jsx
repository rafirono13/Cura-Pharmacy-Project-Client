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
    if (!payment) return;
    setIsDownloading(true);

    const doc = new jsPDF();

    // --- Header Section ---
    // We can't use the logo image directly here without more complexity,
    // so we'll use text. For a logo, html2canvas is needed.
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

    // --- Billed To Section ---
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Billed To:', 14, 50);
    doc.setFont('helvetica', 'normal');
    doc.text(payment.userEmail, 14, 56);

    // --- Items Table ---
    autoTable(doc, {
      startY: 65,
      head: [['Item', 'Quantity', 'Unit Price', 'Total']],
      body: payment.items.map((item) => [
        item.name,
        item.quantity,
        `BDT ${item.price.toFixed(2)}`,
        `BDT ${(item.price * item.quantity).toFixed(2)}`,
      ]),
      headStyles: { fillColor: [243, 244, 246] }, // gray-100
      theme: 'grid',
    });

    // --- Grand Total Section ---
    const finalY = doc.lastAutoTable.finalY;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Grand Total:', 140, finalY + 15, { align: 'right' });
    doc.text(`BDT ${payment.amount.toFixed(2)}`, 200, finalY + 15, {
      align: 'right',
    });

    // --- Footer ---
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
      {/* The visible invoice remains for the user to see on screen */}
      <div className="mx-auto max-w-4xl rounded-lg border bg-white p-4 shadow-lg sm:p-8">
        <div className="bg-white p-4 sm:p-8">
          <header className="flex items-center justify-between border-b pb-8">
            <div>
              <img src={logo} alt="Cura Logo" className="h-16 w-16" />
              <h1 className="text-2xl font-bold text-gray-800">
                Cura Pharmacy
              </h1>
              <p className="text-gray-500">Your Health, Our Priority</p>
            </div>
            <div className="text-right">
              <h2 className="text-4xl font-bold text-gray-700 uppercase">
                Invoice
              </h2>
              <p className="text-gray-500">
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

            <div className="overflow-x-auto">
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

            <div className="mt-8 flex justify-end">
              <div className="w-full max-w-xs space-y-2">
                <div className="flex justify-between">
                  <span className="font-semibold">Subtotal</span>
                  <span className="font-mono">
                    ৳{payment.amount.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between border-t pt-2 text-xl font-bold text-gray-800">
                  <span>Grand Total</span>
                  <span className="font-mono">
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
