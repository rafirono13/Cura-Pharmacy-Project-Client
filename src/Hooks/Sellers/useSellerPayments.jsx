import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../useAxiosSecure';
import useAuth from '../../Auth/useAuth';

const useSellerPayments = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading: authLoading } = useAuth();

  const { data: payments = [], isLoading: isPaymentsLoading } = useQuery({
    enabled: !authLoading && !!user?.email,
    queryKey: ['sellerPayments', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];

      const { data } = await axiosSecure.get(
        `/payments/seller?email=${user.email}`,
      );
      return data;
    },
    refetchOnWindowFocus: true,
  });

  return {
    payments,
    isLoading: authLoading || isPaymentsLoading,
  };
};

export default useSellerPayments;
