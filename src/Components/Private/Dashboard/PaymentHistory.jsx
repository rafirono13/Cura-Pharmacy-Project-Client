import React from 'react';
import { DollarSign, ListOrdered, Calendar, Mail } from 'lucide-react';
import useSellerPayments from '../../../Hooks/Sellers/useSellerPayments';

const PaymentHistory = () => {
  const { payments, isLoading } = useSellerPayments();

  if (isLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-white p-6 shadow-lg sm:p-8">
      <h2 className="text-3xl font-bold text-gray-800">Payment History</h2>
      <p className="mt-1 mb-6 text-gray-500">
        A record of all sales made for your products.
      </p>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="table w-full">
          <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
            <tr>
              <th>Transaction ID</th>
              <th>Buyer Email</th>
              <th>Date</th>
              <th className="text-right">Amount</th>
              <th className="text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.length > 0 ? (
              payments.map((payment) => (
                <tr key={payment._id} className="hover:bg-gray-50">
                  <td className="font-mono text-xs">{payment.transactionId}</td>
                  <td>{payment.userEmail}</td>
                  <td>
                    {new Date(payment.createdAt).toLocaleDateString('en-GB')}
                  </td>
                  <td className="text-right font-semibold">
                    ৳{payment.amount.toFixed(2)}
                  </td>
                  <td className="text-center">
                    {payment.status === 'paid' ? (
                      <span className="badge badge-outline badge-success">
                        Paid
                      </span>
                    ) : (
                      <span className="badge badge-outline badge-warning">
                        Pending
                      </span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-16 text-center">
                  <div className="flex flex-col items-center justify-center gap-3">
                    <DollarSign size={48} className="text-gray-400" />
                    <h3 className="text-xl font-semibold text-gray-700">
                      No Transactions Found
                    </h3>
                    <p className="text-gray-500">
                      There is no payment history to display yet.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentHistory;
