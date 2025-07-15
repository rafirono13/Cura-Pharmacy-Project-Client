import React from 'react';
import { Link } from 'react-router';
import {
  ShoppingCart,
  DollarSign,
  UserCog,
  History,
  Store,
  ArrowRight,
} from 'lucide-react';
import useAuth from '../../../Auth/useAuth';
import useUserStats from '../../../Hooks/useUserStats';

const UserPanel = () => {
  const { user, loading: authLoading } = useAuth();
  const { stats, isStatsLoading } = useUserStats();

  if (authLoading || isStatsLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  const { totalSpent = 0, totalOrders = 0, pendingOrders = 0 } = stats;

  const quickLinks = [
    {
      title: 'Start Shopping',
      description: 'Browse our wide range of medicines.',
      icon: <Store className="h-8 w-8 text-lime-500" />,
      path: '/shop',
      color: 'bg-lime-50',
    },
    {
      title: 'View Your Cart',
      description: 'Review items and proceed to checkout.',
      icon: <ShoppingCart className="h-8 w-8 text-blue-500" />,
      path: '/cart',
      color: 'bg-blue-50',
    },
    {
      title: 'Payment History',
      description: 'Check your past and pending orders.',
      icon: <History className="h-8 w-8 text-purple-500" />,
      path: '/dashboard/user/payment-history',
      color: 'bg-purple-50',
    },
    {
      title: 'Update Profile',
      description: 'Keep your account details up to date.',
      icon: <UserCog className="h-8 w-8 text-orange-500" />,
      path: '/dashboard/user-profile',
      color: 'bg-orange-50',
    },
  ];

  return (
    <div className="w-full space-y-8">
      {/* --- Welcome Banner --- */}
      <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-lime-400 to-green-500 p-8 text-white shadow-lg md:flex-row">
        <div className="flex items-center gap-4">
          <div className="avatar">
            <div className="w-20 rounded-full ring-4 ring-white/50">
              <img
                src={user?.photoURL || 'https://placehold.co/128x128?text=U'}
                alt="User Avatar"
              />
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold">
              Welcome back, {user?.displayName}!
            </h2>
            <p className="opacity-80">Here's your personal health dashboard.</p>
          </div>
        </div>
        <Link
          to="/shop"
          className="btn transform bg-white/20 text-white btn-ghost transition-transform hover:scale-105 hover:bg-white/30"
        >
          Shop Now <ArrowRight size={16} />
        </Link>
      </div>

      {/* --- Quick Stats --- */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="stat rounded-2xl bg-white p-6 shadow-lg">
          <div className="stat-figure text-green-500">
            <DollarSign size={32} />
          </div>
          <div className="stat-title">Total Spent</div>
          <div className="stat-value text-green-600">
            ৳{totalSpent.toFixed(2)}
          </div>
        </div>
        <div className="stat rounded-2xl bg-white p-6 shadow-lg">
          <div className="stat-figure text-blue-500">
            <ShoppingCart size={32} />
          </div>
          <div className="stat-title">Total Orders</div>
          <div className="stat-value text-blue-600">{totalOrders}</div>
        </div>
        <div className="stat rounded-2xl bg-white p-6 shadow-lg">
          <div className="stat-figure text-orange-500">
            <History size={32} />
          </div>
          <div className="stat-title">Pending Orders</div>
          <div className="stat-value text-orange-600">{pendingOrders}</div>
        </div>
      </div>

      {/* --- Quick Links Navigation --- */}
      <div>
        <h3 className="mb-4 text-2xl font-bold text-gray-800">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {quickLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`group flex items-center gap-6 rounded-2xl p-6 shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${link.color}`}
            >
              <div className="flex-shrink-0">{link.icon}</div>
              <div>
                <h4 className="text-xl font-bold text-gray-800">
                  {link.title}
                </h4>
                <p className="text-gray-600">{link.description}</p>
              </div>
              <ArrowRight className="ml-auto h-6 w-6 text-gray-400 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserPanel;
