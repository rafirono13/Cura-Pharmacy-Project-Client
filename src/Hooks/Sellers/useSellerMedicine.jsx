import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import useAuth from '../../Auth/useAuth';
import useAxiosSecure from '../useAxiosSecure';
import Swal from 'sweetalert2';
import useUserRole from '../../Hooks/useUserRole';

const useSellerMedicines = () => {
  const axiosSecure = useAxiosSecure();
  const { user, loading: authLoading } = useAuth();
  const { role, isRoleLoading } = useUserRole();
  const queryClient = useQueryClient();

  // Fetch Medicines based on role
  const {
    data: medicines = [],
    isLoading: isMedicinesLoading,
    error: medicinesError,
  } = useQuery({
    enabled: !authLoading && !!user?.email && !isRoleLoading,
    queryKey: ['medicines', user?.email, role],
    queryFn: async () => {
      if (!user?.email) return [];
      let url = '/medicines';
      if (role === 'seller') {
        url = `/medicines?sellerEmail=${user.email}`;
      }
      console.log(`Fetching medicines for ${role} from URL: ${url}`);
      const { data } = await axiosSecure.get(url);
      return data;
    },
  });

  // --- Update a Medicine ---
  const { mutateAsync: updateMedicine, isPending: isUpdating } = useMutation({
    mutationFn: async ({ id, updatedData }) => {
      const { data } = await axiosSecure.patch(`/medicines/${id}`, updatedData);
      return data;
    },
    onSuccess: (data, { id }) => {
      queryClient.invalidateQueries({
        queryKey: ['medicines', user?.email, role],
      });

      queryClient.invalidateQueries({ queryKey: ['medicine', id] });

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

  // --- Delete a Medicine ---
  const { mutateAsync: deleteMedicine, isPending: isDeleting } = useMutation({
    mutationFn: async (id) => {
      const { data } = await axiosSecure.delete(`/medicines/${id}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['medicines', user?.email, role],
      });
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
    isLoading: authLoading || isRoleLoading || isMedicinesLoading,
    medicinesError,
    updateMedicine,
    isUpdating,
    deleteMedicine,
    isDeleting,
  };
};

export default useSellerMedicines;
