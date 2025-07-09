import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from './useAxiosSecure';
import useAuth from './../Auth/useAuth';

const useUserRole = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading } = useAuth();

  const { data: roleData, isLoading: roleLoading } = useQuery({
    // Only run the query if we have a user email and auth is not loading
    enabled: !!user?.email && !loading,
    queryKey: ['userRole', user?.email],
    queryFn: async () => {
      if (!user?.email) return null;
      // ✅ CHANGE THIS LINE to call the new endpoint
      const res = await axiosSecure.get(`/users/${user.email}`);
      // The backend now sends a single user object, so this works perfectly
      return res.data?.role;
    },
  });

  return { role: roleData, isRoleLoading: roleLoading };
};

export default useUserRole;
