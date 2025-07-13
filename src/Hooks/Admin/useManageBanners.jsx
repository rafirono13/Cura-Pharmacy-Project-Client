import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../useAxiosSecure';

const useManageBanners = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // --- 1. Fetch ALL advertisement requests for the admin ---
  const {
    data: allAds = [],
    isLoading: isAdsLoading,
    error: adsError,
  } = useQuery({
    queryKey: ['allAds'], // A unique key for this admin-specific query
    queryFn: async () => {
      const { data } = await axiosSecure.get('/ads');
      return data;
    },
  });

  // --- 2. Mutation to toggle the banner status ---
  const { mutateAsync: toggleBannerStatus, isPending: isToggling } =
    useMutation({
      mutationFn: async (adId) => {
        const { data } = await axiosSecure.patch(`/ads/${adId}/toggle`);
        return data;
      },
      onSuccess: () => {
        // When a toggle is successful, invalidate the 'allAds' query
        // This tells React Query to refetch the data and update the UI
        queryClient.invalidateQueries({ queryKey: ['allAds'] });
        Swal.fire({
          title: 'Status Updated!',
          text: 'The banner status has been successfully toggled.',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        });
      },
      onError: (error) => {
        console.error('Error toggling banner status:', error);
        Swal.fire({
          title: 'Update Failed',
          text: 'Could not update the banner status. Please try again.',
          icon: 'error',
        });
      },
    });

  return {
    allAds,
    isLoading: isAdsLoading,
    adsError,
    toggleBannerStatus,
    isToggling,
  };
};

export default useManageBanners;
