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
  User,
  Tag,
} from 'lucide-react';
import { CSVLink } from 'react-csv';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useDownloadExcel } from 'react-export-table-to-excel';
import useSalesReport from '../../../../Hooks/Admin/useSalesReport';

const SalesReport = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const tableRef = useRef(null);

  const { reportData, isReportLoading } = useSalesReport(startDate, endDate);

  const { onDownload } = useDownloadExcel({
    currentTableRef: tableRef.current,
    filename: `Cura-Sales-Report-${new Date().toISOString().split('T')[0]}`,
    sheet: 'SalesData',
  });

  const { totalRevenue, totalItems, averageSale } = useMemo(() => {
    const revenue = reportData.reduce((acc, item) => acc + item.totalPrice, 0);
    const items = reportData.length;
    return {
      totalRevenue: revenue,
      totalItems: items,
      averageSale: items > 0 ? revenue / items : 0,
    };
  }, [reportData]);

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
    <div className="p-4 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header and Filter sections are already well-designed */}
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
              Select your desired date range to generate reports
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
              {/* Other export buttons remain the same */}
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
        <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-gray-200 sm:p-8">
          <h3 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-gray-800">
            <BarChart className="h-6 w-6 text-green-600" />
            Sales Analytics
          </h3>
          {isReportLoading ? (
            <div className="flex h-96 items-center justify-center">
              <span className="loading loading-lg loading-dots text-indigo-600"></span>
            </div>
          ) : !startDate || !endDate ? (
            <div className="py-20 text-center">
              <h3 className="text-2xl font-semibold">
                Ready to Generate Report
              </h3>
              <p>Select dates to view analytics.</p>
            </div>
          ) : reportData.length > 0 ? (
            <div className="space-y-8">
              {/* Statistics Cards */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="stat place-items-center rounded-2xl bg-gradient-to-br from-green-50 to-emerald-100 p-4 shadow-md ring-1 ring-green-200">
                  <div className="stat-figure text-green-600">
                    <TrendingUp size={32} />
                  </div>
                  <div className="stat-title">Total Revenue</div>
                  <div className="stat-value text-green-600">
                    ৳{totalRevenue.toFixed(2)}
                  </div>
                  <div className="stat-desc">
                    Across {totalItems} transactions
                  </div>
                </div>
                <div className="stat place-items-center rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 p-4 shadow-md ring-1 ring-blue-200">
                  <div className="stat-figure text-blue-600">
                    <Package size={32} />
                  </div>
                  <div className="stat-title">Total Items Sold</div>
                  <div className="stat-value text-blue-600">{totalItems}</div>
                  <div className="stat-desc">Medicine sales recorded</div>
                </div>
                <div className="stat place-items-center rounded-2xl bg-gradient-to-br from-purple-50 to-pink-100 p-4 shadow-md ring-1 ring-purple-200">
                  <div className="stat-figure text-purple-600">
                    <BarChart size={32} />
                  </div>
                  <div className="stat-title">Average Sale</div>
                  <div className="stat-value text-purple-600">
                    ৳{averageSale.toFixed(2)}
                  </div>
                  <div className="stat-desc">Per transaction</div>
                </div>
              </div>

              {/* --- Wrapper for Dual Layout --- */}
              <div>
                {/* --- Visually Hidden Table for Excel Export (sr-only) --- */}
                <div className="sr-only">
                  <table ref={tableRef}>
                    <thead>
                      <tr>
                        <th>Medicine Name</th>
                        <th>Seller Email</th>
                        <th>Buyer Email</th>
                        <th>Sale Date</th>
                        <th>Quantity</th>
                        <th>Unit Price</th>
                        <th>Total Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reportData.map((item, index) => (
                        <tr key={index}>
                          <td>{item.medicineName}</td>
                          <td>{item.sellerEmail}</td>
                          <td>{item.buyerEmail}</td>
                          <td>
                            {new Date(item.saleDate).toLocaleDateString(
                              'en-GB',
                            )}
                          </td>
                          <td>{item.quantity}</td>
                          <td>{item.unitPrice}</td>
                          <td>{item.totalPrice}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* --- Mobile View: Card List --- */}
                <div className="mt-6 space-y-4 md:hidden">
                  {reportData.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border bg-white p-4 shadow-md transition-all hover:shadow-lg"
                    >
                      <div className="flex items-start justify-between">
                        <p className="text-lg font-bold text-gray-800">
                          {item.medicineName}
                        </p>
                        <p className="font-mono text-lg font-semibold text-green-600">
                          ৳{item.totalPrice.toFixed(2)}
                        </p>
                      </div>
                      <div className="mt-3 space-y-2 text-sm text-gray-500">
                        <p className="flex items-center gap-2">
                          <User size={14} /> {item.buyerEmail}
                        </p>
                        <p className="flex items-center gap-2">
                          <CalendarIcon size={14} />{' '}
                          {new Date(item.saleDate).toLocaleDateString('en-GB')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* --- Desktop View: Scrollable Table --- */}
                <div className="hidden overflow-x-auto rounded-2xl border border-gray-200 md:block">
                  <table className="table w-full">
                    <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                      <tr>
                        <th className="py-4 text-left text-xs font-semibold tracking-wider text-gray-700 uppercase">
                          Medicine Name
                        </th>
                        <th className="py-4 text-left text-xs font-semibold tracking-wider text-gray-700 uppercase">
                          Buyer Email
                        </th>
                        <th className="py-4 text-left text-xs font-semibold tracking-wider text-gray-700 uppercase">
                          Sale Date
                        </th>
                        <th className="py-4 text-right text-xs font-semibold tracking-wider text-gray-700 uppercase">
                          Total Price (BDT)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {reportData.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="py-4 font-medium text-gray-900">
                            {item.medicineName}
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
            </div>
          ) : (
            <div className="py-20 text-center">
              <h3 className="text-2xl font-semibold">No Sales Found</h3>
              <p>There were no sales in this date range.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SalesReport;
