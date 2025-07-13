import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from './useAxiosSecure';
import Swal from 'sweetalert2';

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
  // mutation for adding an item to the cart
  const { mutateAsync: addToCart, isPending: isAddingToCart } = useMutation({
    mutationFn: async (medicine) => {
      const cartItem = {
        userEmail: user.email,
        medicineId: medicine._id,
        name: medicine.name,
        price: medicine.price,
        company: medicine.company,
      };
      const { data } = await axiosSecure.post('/cart', cartItem);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart', user?.email] });
      Swal.fire({
        icon: 'success',
        title: 'Added to Cart!',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true,
      });
    },
    onError: (error) => {
      console.error('Error adding to cart:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error adding to cart',
        text: error.message,
        toast: true,
        position: 'top-end',
      });
    },
  });
};
export default useCart;
