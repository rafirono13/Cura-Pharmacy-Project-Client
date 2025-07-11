import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from '../useAxiosSecure';
import useAuth from '../../Auth/useAuth';
import Swal from 'sweetalert2';

const useAdvertisements = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // --- 1. Fetch the seller's own medicines to populate the dropdown ---
  const { data: sellerMedicines = [], isLoading: isMedicinesLoading } =
    useQuery({
      queryKey: ['sellerMedicinesForAds', user?.email],
      enabled: !!user?.email,
      queryFn: async () => {
        if (!user?.email) return [];
        const { data } = await axiosSecure.get(
          `/medicines?sellerEmail=${user.email}`,
        );
        return data;
      },
    });

  // --- 2. Fetch ads already submitted by this seller ---
  const { data: submittedAds = [], isLoading: isAdsLoading } = useQuery({
    queryKey: ['submittedAds', user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      if (!user?.email) return [];
      const { data } = await axiosSecure.get(`/ads?sellerEmail=${user.email}`);
      return data;
    },
  });

  // --- 3. Mutation to submit a new ad request ---
  const { mutateAsync: submitAd, isPending: isSubmittingAd } = useMutation({
    mutationFn: async (adPayload) => {
      const { data } = await axiosSecure.post('/ads', adPayload);
      return data;
    },
    onSuccess: () => {
      // When a new ad is submitted, refetch the list of submitted ads
      queryClient.invalidateQueries({
        queryKey: ['submittedAds', user?.email],
      });
      Swal.fire({
        title: 'Success!',
        text: 'Your advertisement request has been submitted for review.',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
      });
    },
    onError: (error) => {
      console.error('Error submitting ad:', error);
      Swal.fire({
        title: 'Submission Failed',
        text:
          error.response?.data?.message ||
          'Could not submit your request. Please try again.',
        icon: 'error',
      });
    },
  });

  return {
    sellerMedicines, // For the dropdown
    submittedAds, // For the table
    isLoading: isMedicinesLoading || isAdsLoading, // Combined loading state
    submitAd, // The function to call on form submit
    isSubmittingAd, // To disable the button while submitting
  };
};

export default useAdvertisements;
