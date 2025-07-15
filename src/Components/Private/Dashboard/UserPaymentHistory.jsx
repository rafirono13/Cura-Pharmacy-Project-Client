import React from 'react';
import { Link } from 'react-router';
import {
  DollarSign,
  ListOrdered,
  Calendar,
  Package,
  CreditCard,
  XCircle,
  FileText, // <-- Import the new icon
} from 'lucide-react';
import usePaymentHistory from '../../../Hooks/usePaymentHistory';
import Swal from 'sweetalert2';

const UserPaymentHistory = () => {
  const { paymentHistory, isHistoryLoading, cancelPayment, isCancelling } =
    usePaymentHistory();

  const handleCancel = (paymentId) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, cancel it!',
    }).then((result) => {
      if (result.isConfirmed) {
        cancelPayment(paymentId);
      }
    });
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
      <p className="mt-1 mb-6 text-gray-500">
        A record of all your purchases and pending orders.
      </p>

      <div className="overflow-x-auto rounded-lg border">
        <table className="table w-full">
          <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
            <tr>
              <th className="px-4 py-3">Transaction Info</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paymentHistory.length > 0 ? (
              paymentHistory.map((payment) => (
                <tr key={payment._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-mono text-xs">
                      {payment.transactionId ? (
                        payment.transactionId
                      ) : (
                        <span className="text-gray-400">Awaiting Payment</span>
                      )}
                    </div>
                    <div
                      className={`mt-1 badge text-xs ${
                        payment.status === 'paid'
                          ? 'badge-success'
                          : 'badge-warning'
                      }`}
                    >
                      {payment.status}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {payment.items.map((item) => (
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
                    {/* ✅ THE LOGIC FIX */}
                    {payment.status === 'pending' ? (
                      <div className="flex justify-center gap-2">
                        <Link
                          to={`/checkout/${payment._id}`}
                          className="btn text-white btn-sm btn-success"
                        >
                          <CreditCard size={16} /> Pay
                        </Link>
                        <button
                          onClick={() => handleCancel(payment._id)}
                          className="btn text-white btn-sm btn-error"
                          disabled={isCancelling}
                        >
                          <XCircle size={16} /> Cancel
                        </button>
                      </div>
                    ) : (
                      // If status is 'paid', show the 'View Invoice' button
                      <Link
                        to={`/invoice/${payment._id}`}
                        className="btn text-lime-700 btn-ghost btn-sm"
                      >
                        <FileText size={16} /> View Invoice
                      </Link>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              // ... No payments found row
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
