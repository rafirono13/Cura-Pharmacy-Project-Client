import React, { useState, useMemo } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { format } from 'date-fns';
import {
  BarChart,
  Calendar as CalendarIcon,
  FileDown,
  AlertCircle,
} from 'lucide-react';

import { CSVLink } from 'react-csv';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import useSalesReport from '../../../../Hooks/Admin/useSalesReport';

const SalesReport = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const { reportData, isReportLoading } = useSalesReport(startDate, endDate);

  const totalRevenue = useMemo(
    () => reportData.reduce((acc, item) => acc + item.totalPrice, 0),
    [reportData],
  );

  const csvHeaders = [
    { label: 'Medicine Name', key: 'medicineName' },
    { label: 'Seller Email', key: 'sellerEmail' },
    { label: 'Buyer Email', key: 'buyerEmail' },
    { label: 'Sale Date', key: 'saleDate' },
    { label: 'Quantity', key: 'quantity' },
    { label: 'Unit Price (BDT)', key: 'unitPrice' },
    { label: 'Total Price (BDT)', key: 'totalPrice' },
  ];

  const handlePDFDownload = () => {
    const doc = new jsPDF();
    doc.text('Sales Report', 14, 16);

    autoTable(doc, {
      head: [['Medicine', 'Seller', 'Buyer', 'Date', 'Qty', 'Total Price']],
      body: reportData.map((item) => [
        item.medicineName,
        item.sellerEmail,
        item.buyerEmail,
        new Date(item.saleDate).toLocaleDateString('en-GB'),
        item.quantity,
        `BDT ${item.totalPrice.toFixed(2)}`,
      ]),
      startY: 20,
    });

    const finalY = doc.lastAutoTable.finalY;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Total Revenue:', 140, finalY + 10, { align: 'right' });
    doc.text(`BDT ${totalRevenue.toFixed(2)}`, 200, finalY + 10, {
      align: 'right',
    });

    doc.save(`sales-report-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <div className="w-full space-y-8">
      <div className="w-full rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <h2 className="text-3xl font-bold text-gray-800">Sales Report</h2>
        <p className="mt-1 mb-6 text-gray-500">
          Filter sales by date range and download the report.
        </p>

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:w-auto md:flex-1">
            <div className="dropdown w-full">
              <label
                tabIndex={0}
                className="btn w-full justify-start font-normal btn-outline"
              >
                <CalendarIcon size={16} className="mr-2 text-gray-500" />
                {startDate ? format(startDate, 'PP') : 'Start Date'}
              </label>
              <div
                tabIndex={0}
                className="dropdown-content card-compact card mt-2 w-fit bg-base-100 p-2 text-base-content shadow"
              >
                <DayPicker
                  mode="single"
                  selected={startDate}
                  onSelect={setStartDate}
                />
              </div>
            </div>
            <div className="dropdown w-full">
              <label
                tabIndex={0}
                className="btn w-full justify-start font-normal btn-outline"
              >
                <CalendarIcon size={16} className="mr-2 text-gray-500" />
                {endDate ? format(endDate, 'PP') : 'End Date'}
              </label>
              <div
                tabIndex={0}
                className="dropdown-content card-compact card mt-2 w-fit bg-base-100 p-2 text-base-content shadow"
              >
                <DayPicker
                  mode="single"
                  selected={endDate}
                  onSelect={setEndDate}
                  disabled={{ before: startDate }}
                />
              </div>
            </div>
          </div>
          <div className="flex w-full shrink-0 gap-2 sm:w-auto">
            <CSVLink
              data={reportData}
              headers={csvHeaders}
              filename={`sales-report-${new Date().toISOString().split('T')[0]}.csv`}
              className={`btn flex-1 btn-outline btn-success ${!startDate || !endDate || reportData.length === 0 ? 'btn-disabled' : ''}`}
            >
              <FileDown size={16} /> CSV
            </CSVLink>
            <button
              onClick={handlePDFDownload}
              disabled={!startDate || !endDate || reportData.length === 0}
              className="btn flex-1 btn-outline btn-error"
            >
              <FileDown size={16} /> PDF
            </button>
          </div>
        </div>
      </div>

      <div className="w-full rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <h3 className="mb-4 text-2xl font-bold text-gray-800">
          Report Details
        </h3>

        {isReportLoading ? (
          <div className="flex h-64 items-center justify-center">
            <span className="loading loading-lg loading-dots text-lime-500"></span>
          </div>
        ) : !startDate || !endDate ? (
          <div className="py-16 text-center">
            <BarChart size={48} className="mx-auto text-gray-300" />
            <h3 className="mt-4 text-xl font-semibold text-gray-700">
              Select a Date Range
            </h3>
            <p className="text-gray-500">
              Choose a start and end date above to generate a sales report.
            </p>
          </div>
        ) : reportData.length > 0 ? (
          <>
            <div className="overflow-x-auto rounded-lg border">
              <table className="table w-full">
                <thead className="bg-gray-50 text-sm uppercase">
                  <tr>
                    <th>Medicine Name</th>
                    <th>Seller Email</th>
                    <th>Buyer Email</th>
                    <th>Sale Date</th>
                    <th className="text-right">Total Price (BDT)</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="font-medium">{item.medicineName}</td>
                      <td>{item.sellerEmail}</td>
                      <td>{item.buyerEmail}</td>
                      <td>
                        {new Date(item.saleDate).toLocaleDateString('en-GB')}
                      </td>
                      <td className="text-right font-mono">
                        {item.totalPrice.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex justify-end">
              <div className="stats bg-lime-50 shadow">
                <div className="stat">
                  <div className="stat-title">Total Revenue</div>
                  <div className="stat-value text-lime-600">
                    ৳{totalRevenue.toFixed(2)}
                  </div>
                  <div className="stat-desc">
                    {reportData.length} items sold
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="py-16 text-center">
            <AlertCircle size={48} className="mx-auto text-gray-300" />
            <h3 className="mt-4 text-xl font-semibold text-gray-700">
              No Sales Found
            </h3>
            <p className="text-gray-500">
              There were no sales in the selected date range.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SalesReport;
