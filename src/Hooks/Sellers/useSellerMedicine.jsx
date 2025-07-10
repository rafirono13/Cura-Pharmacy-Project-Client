import { useQuery, useQueryClient } from '@tanstack/react-query';
import useAuth from '../../Auth/useAuth';
import useAxiosSecure from '../useAxiosSecure';
import { queryClient } from './../../Config/queryClient';

const useSellerMedicines = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Fetch Seller's Medicines
  const {
    data: medicines = [],
    isLoading: isMedicineLoading,
    error: medicineError,
  } = useQuery({
    enabled: !!user?.email,
    queryKey: ['sellerMedicines'],
    queryFn: async () => {
      if (!user?.email) return [];
      const { data } = await axiosSecure.get(
        `/medicines?sellerEmail=${user.email}`,
      );
      return data;
    },
  });

  // Update a medicine
};

export default useSellerMedicines;
