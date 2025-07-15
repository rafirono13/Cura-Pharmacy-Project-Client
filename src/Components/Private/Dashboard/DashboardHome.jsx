import React from 'react';
import useAuth from '../../../Auth/useAuth';
import useUserRole from '../../../Hooks/useUserRole';
import AdminPanel from './AdminPanel';
import SellerPanel from './SellerPanel';
import UserPanel from './UserPanel';

const DashboardHome = () => {
  const { loading } = useAuth();
  const { role, isRoleLoading } = useUserRole();

  if (loading || isRoleLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  if (role === 'admin') {
    return <AdminPanel />;
  }

  if (role === 'seller') {
    return <SellerPanel />;
  }

  return <UserPanel />;
};

export default DashboardHome;
