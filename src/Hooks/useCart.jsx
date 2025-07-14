import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from './useAxiosSecure';
import Swal from 'sweetalert2';
import useAuth from '../Auth/useAuth';
import { useNavigate } from 'react-router';

const useCart = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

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
        sellerEmail: medicine.sellerEmail,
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

  // another mutataion for updating item quantity
  const { mutateAsync: updateQuantity, isPending: isUpdatingQuantity } =
    useMutation({
      mutationFn: async ({ medicineId, quantity }) => {
        const { data } = await axiosSecure.patch(`/cart/update-quantity`, {
          userEmail: user.email,
          medicineId,
          quantity,
        });
        return data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['cart', user?.email] });
      },
    });

  // mutatation to remove the item from the cart
  const { mutateAsync: removeFromCart, isPending: isRemovingFromCart } =
    useMutation({
      mutationFn: async (medicineId) => {
        const { data } = await axiosSecure.delete(`cart/item`, {
          data: { userEmail: user.email, medicineId },
        });
        return data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['cart', user?.email] });
        Swal.fire({
          icon: 'success',
          title: 'Removed from Cart!',
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 1500,
          timerProgressBar: true,
        });
      },
    });
  // New mutation to create a pending payment record
  const { mutateAsync: initiateCheckout, isPending: isInitiatingCheckout } =
    useMutation({
      mutationFn: async (cart) => {
        const pendingPayment = {
          userEmail: user.email,
          items: cart.items,
          amount: cart.items.reduce(
            (total, item) => total + item.price * item.quantity,
            0,
          ),
        };
        const { data } = await axiosSecure.post(
          '/payments/initiate',
          pendingPayment,
        );
        return data;
      },
      onSuccess: (data) => {
        console.log('INSIDE ONSUCCESS. Received data:', data);
        if (data._id) {
          queryClient.invalidateQueries({
            queryKey: ['paymentHistory', user?.email],
          });
          navigate(`/checkout/${data._id}`);
        } else {
          console.error(
            'Navigation failed: data._id is missing or falsy.',
            data,
          );
        }
      },
      onError: (error) => {
        console.error('Error initiating checkout:', error);
        Swal.fire(
          'Error',
          'Could not proceed to checkout. Please try again.',
          'error',
        );
      },
    });
  return {
    cart,
    isCartLoading,
    addToCart,
    isAddingToCart,
    updateQuantity,
    isUpdatingQuantity,
    removeFromCart,
    isRemovingFromCart,
    initiateCheckout,
    isInitiatingCheckout,
  };
};
export default useCart;
