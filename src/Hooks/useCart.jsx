import { useQuery, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from './useAxiosSecure';

const useCart = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Fetch the user's cart
  const { data: cart = { items: [] }, isLoading: isCartLoading } = useQuery({
    queryKey: ['cart', user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      if (!user?.email) return { items: [] };
      const { data } = await axiosSecure.get(`/cart/${user.email}`);
      return data;
    },
  });
};
export default useCart;
