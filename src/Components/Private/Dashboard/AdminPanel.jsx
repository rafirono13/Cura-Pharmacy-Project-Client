import React from 'react';
import { DollarSign, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import useAdminStats from '../../../Hooks/Admin/useAdminStats';

const AdminPanel = () => {
  const { stats, isStatsLoading } = useAdminStats();

  if (isStatsLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  const { totalRevenue = 0, paidTotal = 0, pendingTotal = 0 } = stats;

  return (
    <div className="w-full space-y-8">
      <h2 className="text-3xl font-bold text-gray-800">Platform Overview</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Total Revenue */}
        <div className="stat rounded-2xl bg-white p-6 shadow-lg">
          <div className="stat-figure text-green-500">
            <DollarSign size={40} />
          </div>
          <div className="stat-title text-gray-500">Total Revenue</div>
          <div className="stat-value text-3xl font-extrabold text-green-600">
            ৳{totalRevenue.toFixed(2)}
          </div>
          <div className="stat-desc text-gray-400">Total sales completed</div>
        </div>

        {/* Paid Total */}
        <div className="stat rounded-2xl bg-white p-6 shadow-lg">
          <div className="stat-figure text-sky-500">
            <CheckCircle size={40} />
          </div>
          <div className="stat-title text-gray-500">Paid Transactions</div>
          <div className="stat-value text-3xl font-extrabold text-sky-600">
            ৳{paidTotal.toFixed(2)}
          </div>
          <div className="stat-desc text-gray-400">Funds received</div>
        </div>

        {/* Pending Total */}
        <div className="stat rounded-2xl bg-white p-6 shadow-lg">
          <div className="stat-figure text-orange-500">
            <Clock size={40} />
          </div>
          <div className="stat-title text-gray-500">Pending Payments</div>
          <div className="stat-value text-3xl font-extrabold text-orange-600">
            ৳{pendingTotal.toFixed(2)}
          </div>
          <div className="stat-desc text-gray-400">Awaiting completion</div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
