import React, { useState } from 'react';
import {
  DollarSign,
  ListOrdered,
  Calendar,
  CheckCircle,
  Clock,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import usePaymentHistory from '../../../Hooks/usePaymentHistory';

const UserPaymentHistory = () => {
  const { paymentHistory, isHistoryLoading } = usePaymentHistory();
  const [expandedRow, setExpandedRow] = useState(null);

  const toggleRow = (id) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  if (isHistoryLoading) {
    return (
      <div className="flex justify-center p-10">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-white p-4 shadow-lg sm:p-6 md:p-8">
      <h2 className="text-3xl font-bold text-gray-800">My Payment History</h2>
      <p className="mt-1 mb-6 text-gray-500">A record of all your purchases.</p>

      <div className="overflow-x-auto rounded-lg border">
        <table className="table w-full">
          {/* Table Head */}
          <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
            <tr>
              <th className="w-12 px-6 py-3"></th> {/* For expand icon */}
              <th className="px-6 py-3">
                <div className="flex items-center gap-2">
                  <ListOrdered size={16} />
                  <span>Transaction ID</span>
                </div>
              </th>
              <th className="px-6 py-3">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>Date</span>
                </div>
              </th>
              <th className="px-6 py-3 text-right">
                <div className="flex items-center justify-end gap-2">
                  <DollarSign size={16} />
                  <span>Amount</span>
                </div>
              </th>
              <th className="px-6 py-3 text-center">
                <span>Status</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {paymentHistory.length > 0 ? (
              paymentHistory.map((payment) => (
                <React.Fragment key={payment._id}>
                  {/* Main Row */}
                  <tr
                    className="cursor-pointer hover:bg-gray-100"
                    onClick={() => toggleRow(payment._id)}
                  >
                    <td className="px-6 py-4">
                      {expandedRow === payment._id ? (
                        <ChevronDown size={18} />
                      ) : (
                        <ChevronRight size={18} />
                      )}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs">
                      {payment.transactionId}
                    </td>
                    <td className="px-6 py-4">
                      {new Date(payment.createdAt).toLocaleDateString('en-GB')}
                    </td>
                    <td className="px-6 py-4 text-right font-semibold">
                      ৳{payment.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`badge gap-2 ${payment.status === 'paid' ? 'badge-success' : 'badge-warning'}`}
                      >
                        {payment.status === 'paid' ? (
                          <CheckCircle size={14} />
                        ) : (
                          <Clock size={14} />
                        )}
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                  {/* Expanded Row with Item Details */}
                  {expandedRow === payment._id && (
                    <tr className="bg-gray-50">
                      <td colSpan="5" className="px-6 py-4">
                        <div className="p-4">
                          <h4 className="mb-2 font-bold">
                            Items in this Order:
                          </h4>
                          <ul className="list-disc space-y-1 pl-5">
                            {payment.items.map((item) => (
                              <li key={item.medicineId} className="text-sm">
                                {item.name} (x{item.quantity}) - ৳
                                {item.price.toFixed(2)} each
                              </li>
                            ))}
                          </ul>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-16 text-center">
                  <h3 className="text-lg font-semibold text-gray-600">
                    No Payments Found
                  </h3>
                  <p className="text-gray-500">
                    You have not made any purchases yet.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserPaymentHistory;
