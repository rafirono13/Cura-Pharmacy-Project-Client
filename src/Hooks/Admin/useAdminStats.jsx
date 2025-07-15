import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../useAxiosSecure';
import useAuth from '../../Auth/useAuth';

const useAdminStats = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading } = useAuth();

  const { data: stats = {}, isLoading: isStatsLoading } = useQuery({
    queryKey: ['admin-stats', user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axiosSecure.get('/sales-report/admin-stats');
      return data;
    },
  });

  return { stats, isStatsLoading };
};

export default useAdminStats;
