import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from './useAxiosSecure';
import useAuth from '../Auth/useAuth';

const useUserStats = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading } = useAuth();

  const { data: stats = {}, isLoading: isStatsLoading } = useQuery({
    queryKey: ['user-stats', user?.email],
    enabled: !loading && !!user?.email,
    queryFn: async () => {
      const { data } = await axiosSecure.get(
        `/payments/user-stats?email=${user.email}`,
      );
      return data;
    },
  });

  return { stats, isStatsLoading };
};

export default useUserStats;
