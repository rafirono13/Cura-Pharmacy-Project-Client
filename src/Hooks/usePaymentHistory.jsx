import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import useAuth from '../Auth/useAuth';
import useAxiosSecure from './useAxiosSecure';
import Swal from 'sweetalert2';

const usePaymentHistory = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const { data: paymentHistory = [], isLoading: isHistoryLoading } = useQuery({
    queryKey: ['paymentHistory', user?.email],
    enabled: !authLoading && !!user?.email,
    queryFn: async () => {
      if (!user?.email) return [];
      const { data } = await axiosSecure.get(`/payments/history/${user.email}`);
      return data;
    },
  });

  const { mutateAsync: cancelPayment, isPending: isCancelling } = useMutation({
    mutationFn: async (paymentId) => {
      const { data } = await axiosSecure.delete(`/payments/${paymentId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['paymentHistory', user?.email],
      });
      Swal.fire(
        'Cancelled!',
        'Your pending order has been cancelled.',
        'success',
      );
    },
    onError: (error) => {
      console.error('Error canceling payment:', error);
      Swal.fire(
        'Error!',
        'Could not cancel the order. Please try again.',
        'error',
      );
    },
  });

  return { paymentHistory, isHistoryLoading, cancelPayment, isCancelling };
};

export default usePaymentHistory;
