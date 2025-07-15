import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../useAxiosSecure';
import Swal from 'sweetalert2';

const useManagePayments = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  // Fetch all the payments for admin
  const {
    data: payments = [],
    isLoading: isPaymentsLoading,
    refetch,
  } = useQuery({
    queryKey: ['allPaymentsAdmin'],
    queryFn: async () => {
      const { data } = await axiosSecure.get(`payments/admin/all`);
      return data;
    },
  });
  // Mutation for accepting payments from admin
  const { mutateAsync: acceptPayment, isPending: isAccepting } = useMutation({
    mutationFn: async (paymentId) => {
      const { data } = await axiosSecure.patch(`/payments/${paymentId}/accept`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allPaymentsAdmin'] });
      Swal.fire({
        title: 'Accepted!',
        text: 'The payment has been marked as paid.',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'top-end',
        timerProgressBar: true,
      });
    },
    onError: (error) => {
      console.error('Error accepting payment:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error accepting payment',
        text: error.message,
        toast: true,
        position: 'top-end',
      });
    },
  });
  return {
    payments,
    isPaymentsLoading,
    acceptPayment,
    isAccepting,
    refetchPayments: refetch,
  };
};

export default useManagePayments;
