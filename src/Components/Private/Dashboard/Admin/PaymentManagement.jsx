import React from 'react';
import { CheckCircle, Clock, DollarSign, Mail, Calendar } from 'lucide-react';
import useManagePayments from '../../../../Hooks/Admin/useManagePayments';

const PaymentManagement = () => {
  const { payments, isPaymentsLoading, acceptPayment, isAccepting } =
    useManagePayments();

  const handleAcceptPayment = (payment) => {
    if (isAccepting) return;
    acceptPayment(payment._id);
  };

  if (isPaymentsLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center p-10">
        <span className="loading loading-lg loading-dots text-lime-500" />
      </div>
    );
  }

  /* ----------  MOBILE CARD  ---------- */
  const MobileCard = ({ payment }) => (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 font-semibold">
          <Mail size={14} className="text-gray-400" />
          <span className="truncate">{payment.userEmail}</span>
        </div>

        <div className="flex items-center gap-2">
          <Calendar size={14} className="text-gray-400" />
          <span>{new Date(payment.createdAt).toLocaleDateString('en-GB')}</span>
        </div>

        {payment.transactionId && (
          <div className="font-mono text-xs text-gray-500">
            TxnID: {payment.transactionId}
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <span className="flex items-center gap-1 font-semibold">
            <DollarSign size={14} />
            {payment.amount.toFixed(2)}
          </span>

          <span
            className={`badge gap-1 text-xs ${
              payment.status === 'paid' ? 'badge-success' : 'badge-warning'
            }`}
          >
            {payment.status === 'paid' ? (
              <CheckCircle size={12} />
            ) : (
              <Clock size={12} />
            )}
            {payment.status}
          </span>
        </div>
      </div>

      {payment.status === 'pending' && (
        <button
          onClick={() => handleAcceptPayment(payment)}
          disabled={isAccepting}
          className="btn mt-3 w-full btn-outline btn-sm btn-success"
        >
          Accept Payment
        </button>
      )}
      {payment.status !== 'pending' && (
        <span className="mt-3 badge w-full badge-ghost">Completed</span>
      )}
    </div>
  );

  /* ----------  DESKTOP TABLE  ---------- */
  const DesktopTable = () => (
    <div className="overflow-x-auto rounded-lg border">
      <table className="table w-full">
        <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
          <tr>
            <th className="px-4 py-3">User Email</th>
            <th className="px-4 py-3">Transaction ID</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3 text-right">Amount</th>
            <th className="px-4 py-3 text-center">Status</th>
            <th className="px-4 py-3 text-center">Action</th>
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
                <td className="px-4 py-3 font-mono text-xs">
                  {payment.transactionId || (
                    <span className="text-gray-400">N/A</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar size={14} className="text-gray-400" />
                    <span>
                      {new Date(payment.createdAt).toLocaleDateString('en-GB')}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-right font-semibold">
                  <div className="flex items-center justify-end gap-1">
                    <DollarSign size={14} />
                    <span>{payment.amount.toFixed(2)}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <span
                    className={`badge gap-2 ${
                      payment.status === 'paid'
                        ? 'badge-success'
                        : 'badge-warning'
                    }`}
                  >
                    {payment.status === 'paid' ? (
                      <CheckCircle size={14} />
                    ) : (
                      <Clock size={14} />
                    )}
                    {payment.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  {payment.status === 'pending' ? (
                    <button
                      onClick={() => handleAcceptPayment(payment)}
                      disabled={isAccepting}
                      className="btn btn-outline btn-sm btn-success"
                    >
                      Accept Payment
                    </button>
                  ) : (
                    <span className="badge badge-ghost">Completed</span>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="py-16 text-center">
                <h3 className="text-lg font-semibold text-gray-600">
                  No Payments Found
                </h3>
                <p className="text-gray-500">
                  There are currently no payments to manage.
                </p>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="w-full rounded-2xl bg-white p-4 shadow-lg sm:p-6 md:p-8">
      <h2 className="text-3xl font-bold text-gray-800">Payment Management</h2>
      <p className="mt-1 mb-6 text-gray-500">
        Review and confirm all user payments on the platform.
      </p>

      {/* Mobile cards */}
      <div className="block space-y-4 md:hidden">
        {payments.length > 0 ? (
          payments.map((payment) => (
            <MobileCard key={payment._id} payment={payment} />
          ))
        ) : (
          <div className="py-16 text-center">
            <h3 className="text-lg font-semibold text-gray-600">
              No Payments Found
            </h3>
            <p className="text-gray-500">
              There are currently no payments to manage.
            </p>
          </div>
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block">
        <DesktopTable />
      </div>
    </div>
  );
};

export default PaymentManagement;
