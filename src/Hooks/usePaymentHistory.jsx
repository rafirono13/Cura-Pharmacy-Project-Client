import { useQuery } from '@tanstack/react-query';
import useAuth from '../Auth/useAuth';
import useAxiosSecure from './useAxiosSecure';

const usePaymentHistory = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: paymentHistory = [], isLoading: isHistoryLoading } = useQuery({
    queryKey: ['paymentHistory', user?.email],
    enabled: !authLoading && !!user?.email,
    queryFn: async () => {
      if (!user?.email) return [];
      const { data } = await axiosSecure.get(`/payments/history/${user.email}`);
      return data;
    },
  });

  return { paymentHistory, isHistoryLoading };
};

export default usePaymentHistory;
