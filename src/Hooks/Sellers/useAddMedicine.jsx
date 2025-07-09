import { useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from './../useAxiosSecure';

const useAddMedicine = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const { mutateAsync: addMedicine, isPending: isAddingMedicine } = useMutation(
    {
      mutationFn: async (newMedicineData) => {
        const { data } = await axiosSecure.post('/medicines', newMedicineData);
        return data;
      },
      onSuccess: (data) => {
        if (data.insertedId) {
          Swal.fire({
            title: 'Success!',
            text: 'Medicine has been added to your inventory.',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false,
          });
          // Invalidate and refetch any queries that depend on this data
          queryClient.invalidateQueries({ queryKey: ['sellerMedicines'] });
        }
      },
      onError: (error) => {
        Swal.fire({
          title: 'Error!',
          text:
            error.response?.data?.message ||
            'There was an issue adding the medicine.',
          icon: 'error',
        });
        console.error('Error adding medicine:', error);
      },
    },
  );

  return { addMedicine, isAddingMedicine };
};

export default useAddMedicine;
