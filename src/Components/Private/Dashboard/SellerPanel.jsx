import React from 'react';
import { DollarSign, CheckCircle, Clock } from 'lucide-react';
import useSellerStats from '../../../Hooks/Sellers/useSellerStats';

const SellerPanel = () => {
  const { stats, isStatsLoading } = useSellerStats();

  if (isStatsLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  const { paidTotal = 0, pendingTotal = 0 } = stats;
  const totalRevenue = paidTotal;

  return (
    <div className="w-full space-y-8">
      <h2 className="text-3xl font-bold text-gray-800">Your Sales Overview</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Total Revenue */}
        <div className="stat rounded-2xl bg-white p-6 shadow-lg">
          <div className="stat-figure text-green-500">
            <DollarSign size={40} />
          </div>
          <div className="stat-title text-gray-500">Your Total Revenue</div>
          <div className="stat-value text-3xl font-extrabold text-green-600">
            ৳{totalRevenue.toFixed(2)}
          </div>
          <div className="stat-desc text-gray-400">
            Total from completed sales
          </div>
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
          <div className="stat-title text-gray-500">Pending Orders</div>
          <div className="stat-value text-3xl font-extrabold text-orange-600">
            ৳{pendingTotal.toFixed(2)}
          </div>
          <div className="stat-desc text-gray-400">
            Awaiting payment from users
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerPanel;
