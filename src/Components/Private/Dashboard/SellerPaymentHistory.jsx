import React from 'react';

import {
  DollarSign,
  Package,
  Calendar,
  Mail,
  CheckCircle,
  Clock,
} from 'lucide-react';
import useSellerPayments from '../../../Hooks/Sellers/useSellerPayments';
import useAuth from '../../../Auth/useAuth';

const SellerPaymentHistory = () => {
  const { user } = useAuth();
  const { payments, isLoading } = useSellerPayments();

  if (isLoading) {
    return (
      <div className="flex justify-center p-10">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-white p-4 shadow-lg sm:p-6 md:p-8">
      <h2 className="text-3xl font-bold text-gray-800">Your Sales History</h2>
      <p className="mt-1 mb-6 text-gray-500">
        A record of all sales made for your products.
      </p>

      <div className="overflow-x-auto rounded-lg border">
        <table className="table w-full">
          <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
            <tr>
              <th className="px-4 py-3">Buyer Email</th>
              <th className="px-4 py-3">My Items in this Order</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Order Total</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.length > 0 ? (
              payments.map((payment) => (
                <tr key={payment._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Mail size={14} className="text-gray-400" />
                      <span>{payment.userEmail}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {/* Filter to show only the items sold by this seller in the transaction */}
                    {payment.items
                      .filter((item) => item.sellerEmail === user.email)
                      .map((item) => (
                        <div key={item.medicineId}>
                          {item.name} (x{item.quantity})
                        </div>
                      ))}
                  </td>
                  <td className="px-4 py-3">
                    {new Date(payment.createdAt).toLocaleDateString('en-GB')}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold">
                    ৳{payment.amount.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-center">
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
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-16 text-center">
                  <h3 className="text-lg font-semibold text-gray-600">
                    No Sales Found
                  </h3>
                  <p className="text-gray-500">
                    You have not sold any products yet.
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

export default SellerPaymentHistory;
