import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../useAxiosSecure';
import useAuth from '../../Auth/useAuth';

const useSellerStats = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading } = useAuth();

  const { data: stats = {}, isLoading: isStatsLoading } = useQuery({
    queryKey: ['seller-stats', user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axiosSecure.get(
        `/sales-report/seller-stats?email=${user.email}`,
      );
      return data;
    },
  });

  return { stats, isStatsLoading };
};

export default useSellerStats;
