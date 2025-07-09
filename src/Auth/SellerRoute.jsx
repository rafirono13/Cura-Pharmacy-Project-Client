import { Navigate, useLocation } from 'react-router';
import useUserRole from './../Hooks/useUserRole';
import useAuth from './useAuth';

const SellerRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const { role, isRoleLoading } = useUserRole();
  const location = useLocation();

  if (loading || isRoleLoading) return <span>Loading...</span>;

  if (user && role === 'seller') return children;

  return <Navigate to="/unauthorized" state={{ from: location }} replace />;
};

export default SellerRoute;
