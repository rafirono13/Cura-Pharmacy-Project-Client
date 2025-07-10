import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import useAuth from '../../Auth/useAuth';
import useAxiosSecure from '../useAxiosSecure';
import { queryClient } from './../../Config/queryClient';
import { Swal } from 'sweetalert2';

const useSellerMedicines = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Fetch Seller's Medicines
  const {
    data: medicines = [],
    isLoading: isMedicinesLoading,
    error: medicinesError,
  } = useQuery({
    // Only run the query if the user and their email are available
    enabled: !!user?.email,
    queryKey: ['sellerMedicines', user?.email],
    queryFn: async () => {
      if (!user?.email) return [];
      const { data } = await axiosSecure.get(
        `/medicines?sellerEmail=${user.email}`,
      );
      return data;
    },
  });

  // Update a medicine
  const { mutateAsync: updateMedicine, isPending: isUpdating } = useMutation({
    mutationFn: async ({ id, updatedData }) => {
      const { data } = await axiosSecure.patch(`/medicines/${id}`, updatedData);
      return data;
    },
    onSuccess: () => {
      // When an update is successful, invalidate the 'sellerMedicines' query
      // This tells React Query to automatically refetch the data
      queryClient.invalidateQueries(['sellerMedicines', user?.email]);
      Swal.fire({
        title: 'Updated!',
        text: 'The medicine has been updated successfully.',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });
    },
    onError: (error) => {
      console.error('Error updating medicine:', error);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to update medicine. Please try again.',
        icon: 'error',
      });
    },
  });

  // Delete a medicine
  const { mutateAsync: deleteMedicine, isPending: isDeleting } = useMutation({
    mutationFn: async (id) => {
      const { data } = await axiosSecure.delete(`/medicines/${id}`);
      return data;
    },
    onSuccess: () => {
      // Invalidate and refetch to update the UI
      queryClient.invalidateQueries(['sellerMedicines', user?.email]);
      Swal.fire({
        title: 'Deleted!',
        text: 'The medicine has been removed from your inventory.',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });
    },
    onError: (error) => {
      console.error('Error deleting medicine:', error);
      Swal.fire({
        title: 'Oops!',
        text: 'Something went wrong. Could not delete the medicine.',
        icon: 'error',
      });
    },
  });

  return {
    medicines,
    isMedicinesLoading,
    medicinesError,
    updateMedicine,
    isUpdating,
    deleteMedicine,
    isDeleting,
  };
};

export default useSellerMedicines;
