import React, { useState, useMemo, useRef } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { format } from 'date-fns';
import {
  BarChart,
  Calendar as CalendarIcon,
  FileDown,
  AlertCircle,
  TrendingUp,
  Package,
} from 'lucide-react';
import { CSVLink } from 'react-csv';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useDownloadExcel } from 'react-export-table-to-excel';
import useSalesReport from '../../../../Hooks/Admin/useSalesReport';

const SalesReport = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // The ref will now point to our single, responsive table
  const tableRef = useRef(null);

  const { reportData, isReportLoading } = useSalesReport(startDate, endDate);

  // This hook will now correctly get the ref once the table is rendered
  const { onDownload } = useDownloadExcel({
    currentTableRef: tableRef.current,
    filename: `Cura-Sales-Report-${new Date().toISOString().split('T')[0]}`,
    sheet: 'SalesData',
  });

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
    <div className="min-h-scree p-4 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header and Filter sections remain the same */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Sales Report
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Comprehensive sales analytics and reporting dashboard
          </p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-gray-200 sm:p-8">
          <div className="mb-6">
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-gray-800">
              <CalendarIcon className="h-6 w-6 text-indigo-600" />
              Date Range Filter
            </h2>
            <p className="mt-1 text-gray-500">
              Select your desired date range to generate detailed sales reports
            </p>
          </div>

          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:w-auto lg:flex-1">
              <div className="dropdown w-full">
                <label
                  tabIndex={0}
                  className="btn w-full justify-start font-normal transition-all btn-outline hover:scale-105 hover:shadow-md"
                >
                  <CalendarIcon size={18} className="mr-2 text-indigo-500" />
                  {startDate ? format(startDate, 'PP') : 'Select Start Date'}
                </label>
                <div
                  tabIndex={0}
                  className="dropdown-content card-compact card mt-2 w-fit bg-base-100 p-2 text-base-content shadow-xl ring-1 ring-gray-200"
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
                  className="btn w-full justify-start font-normal transition-all btn-outline hover:scale-105 hover:shadow-md"
                >
                  <CalendarIcon size={18} className="mr-2 text-indigo-500" />
                  {endDate ? format(endDate, 'PP') : 'Select End Date'}
                </label>
                <div
                  tabIndex={0}
                  className="dropdown-content card-compact card mt-2 w-fit bg-base-100 p-2 text-base-content shadow-xl ring-1 ring-gray-200"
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

            <div className="flex w-full shrink-0 gap-3 sm:w-auto">
              <button
                onClick={onDownload}
                disabled={!startDate || !endDate || reportData.length === 0}
                className="btn flex-1 transition-all btn-outline btn-success hover:scale-105 hover:shadow-md"
              >
                <FileDown size={18} /> Excel
              </button>
              <CSVLink
                data={reportData}
                headers={csvHeaders}
                filename={`sales-report-${new Date().toISOString().split('T')[0]}.csv`}
                className={`btn flex-1 transition-all btn-outline btn-info hover:scale-105 hover:shadow-md ${!startDate || !endDate || reportData.length === 0 ? 'btn-disabled' : ''}`}
              >
                <FileDown size={18} /> CSV
              </CSVLink>
              <button
                onClick={handlePDFDownload}
                disabled={!startDate || !endDate || reportData.length === 0}
                className="btn flex-1 transition-all btn-outline btn-error hover:scale-105 hover:shadow-md"
              >
                <FileDown size={18} /> PDF
              </button>
            </div>
          </div>
        </div>

        {/* Report Content */}
        <div className="rounded-3xl bg-white shadow-xl ring-1 ring-gray-200">
          <div className="p-6 sm:p-8">
            <h3 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-gray-800">
              <BarChart className="h-6 w-6 text-green-600" />
              Sales Analytics
            </h3>

            {isReportLoading ? (
              <div className="flex h-96 items-center justify-center">
                <div className="text-center">
                  <div className="loading mb-4 loading-lg loading-dots text-indigo-600"></div>
                  <p className="font-medium text-gray-500">
                    Loading sales data...
                  </p>
                </div>
              </div>
            ) : !startDate || !endDate ? (
              <div className="py-20 text-center">
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-purple-100">
                  <BarChart size={48} className="text-indigo-600" />
                </div>
                <h3 className="mb-2 text-2xl font-semibold text-gray-700">
                  Ready to Generate Report
                </h3>
                <p className="mx-auto max-w-md text-gray-500">
                  Select both start and end dates above to view comprehensive
                  sales analytics and generate detailed reports.
                </p>
              </div>
            ) : reportData.length > 0 ? (
              <div className="space-y-8">
                {/* Statistics Cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  <div className="stats bg-gradient-to-br from-green-50 to-emerald-50 shadow-lg ring-1 ring-green-200">
                    <div className="stat">
                      <div className="stat-figure text-green-600">
                        <TrendingUp size={32} />
                      </div>
                      <div className="stat-title text-green-700">
                        Total Revenue
                      </div>
                      <div className="stat-value text-green-600">
                        ৳{totalRevenue.toFixed(2)}
                      </div>
                      <div className="stat-desc text-green-600">
                        Across {reportData.length} transactions
                      </div>
                    </div>
                  </div>
                  <div className="stats bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg ring-1 ring-blue-200">
                    <div className="stat">
                      <div className="stat-figure text-blue-600">
                        <Package size={32} />
                      </div>
                      <div className="stat-title text-blue-700">
                        Total Items
                      </div>
                      <div className="stat-value text-blue-600">
                        {reportData.length}
                      </div>
                      <div className="stat-desc text-blue-600">
                        Medicine sales recorded
                      </div>
                    </div>
                  </div>
                  <div className="stats bg-gradient-to-br from-purple-50 to-pink-50 shadow-lg ring-1 ring-purple-200">
                    <div className="stat">
                      <div className="stat-figure text-purple-600">
                        <BarChart size={32} />
                      </div>
                      <div className="stat-title text-purple-700">
                        Average Sale
                      </div>
                      <div className="stat-value text-purple-600">
                        ৳{(totalRevenue / reportData.length).toFixed(2)}
                      </div>
                      <div className="stat-desc text-purple-600">
                        Per transaction
                      </div>
                    </div>
                  </div>
                </div>

                {/* ✅ 3. RESPONSIVE TABLE WRAPPER */}
                {/* This div makes the table scroll horizontally on small screens */}
                <div className="overflow-x-auto rounded-2xl border border-gray-200">
                  <table ref={tableRef} className="table w-full">
                    <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                      <tr>
                        <th className="py-4 text-xs font-semibold tracking-wider text-gray-700 uppercase">
                          Medicine Name
                        </th>
                        <th className="py-4 text-xs font-semibold tracking-wider text-gray-700 uppercase">
                          Seller Email
                        </th>
                        <th className="py-4 text-xs font-semibold tracking-wider text-gray-700 uppercase">
                          Buyer Email
                        </th>
                        <th className="py-4 text-xs font-semibold tracking-wider text-gray-700 uppercase">
                          Sale Date
                        </th>
                        <th className="py-4 text-right text-xs font-semibold tracking-wider text-gray-700 uppercase">
                          Total Price (BDT)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {reportData.map((item, index) => (
                        <tr
                          key={index}
                          className="transition-all duration-200 hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50"
                        >
                          <td className="py-4 font-medium text-gray-900">
                            {item.medicineName}
                          </td>
                          <td className="py-4 text-gray-600">
                            {item.sellerEmail}
                          </td>
                          <td className="py-4 text-gray-600">
                            {item.buyerEmail}
                          </td>
                          <td className="py-4 text-gray-600">
                            {new Date(item.saleDate).toLocaleDateString(
                              'en-GB',
                            )}
                          </td>
                          <td className="py-4 text-right font-mono font-semibold text-green-600">
                            ৳{item.totalPrice.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center">
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-orange-100 to-red-100">
                  <AlertCircle size={48} className="text-orange-600" />
                </div>
                <h3 className="mb-2 text-2xl font-semibold text-gray-700">
                  No Sales Found
                </h3>
                <p className="mx-auto max-w-md text-gray-500">
                  There were no sales recorded in the selected date range. Try
                  adjusting your date filters or check back later.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesReport;
