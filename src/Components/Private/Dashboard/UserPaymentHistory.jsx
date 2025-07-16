import React from 'react';
import { Link } from 'react-router';
import { CreditCard, XCircle, FileText, Calendar, Package } from 'lucide-react';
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

      {/* --- Desktop View: Table (Hidden on small screens) --- */}
      <div className="hidden overflow-x-auto rounded-lg border md:block">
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
                      {payment.transactionId || (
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

      {/* --- Mobile View: Cards (Visible only on small screens) --- */}
      <div className="space-y-4 md:hidden">
        {paymentHistory.length > 0 ? (
          paymentHistory.map((payment) => (
            <div
              key={payment._id}
              className="rounded-lg border bg-white p-4 shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div
                    className={`badge text-xs font-semibold ${
                      payment.status === 'paid'
                        ? 'badge-success'
                        : 'badge-warning'
                    }`}
                  >
                    {payment.status}
                  </div>
                  <div className="mt-2 text-lg font-bold text-gray-800">
                    ৳{payment.amount.toFixed(2)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Calendar size={14} />
                    <span>
                      {new Date(payment.createdAt).toLocaleDateString('en-GB')}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs break-all text-gray-400">
                    {payment.transactionId || 'N/A'}
                  </p>
                </div>
              </div>
              <div className="divider my-3"></div>
              <div>
                <h4 className="mb-2 flex items-center gap-2 font-semibold text-gray-600">
                  <Package size={16} /> Items
                </h4>
                <div className="space-y-1 text-sm text-gray-700">
                  {payment.items.map((item) => (
                    <div key={item.medicineId} className="flex justify-between">
                      <span>
                        {item.name}{' '}
                        <span className="text-gray-500">x{item.quantity}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                {payment.status === 'pending' ? (
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/checkout/${payment._id}`}
                      className="btn flex-1 text-white btn-sm btn-success"
                    >
                      <CreditCard size={16} /> Pay Now
                    </Link>
                    <button
                      onClick={() => handleCancel(payment._id)}
                      className="btn text-white btn-sm btn-error"
                      disabled={isCancelling}
                    >
                      <XCircle size={16} />
                    </button>
                  </div>
                ) : (
                  <Link
                    to={`/invoice/${payment._id}`}
                    className="btn w-full text-lime-700 btn-ghost btn-sm"
                  >
                    <FileText size={16} /> View Invoice
                  </Link>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="py-16 text-center">
            <h3 className="text-lg font-semibold text-gray-600">
              No Payments Found
            </h3>
            <p className="text-gray-500">
              You have not made any purchases yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserPaymentHistory;
