import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react'; // Import useMemo
import useAxiosSecure from '../useAxiosSecure';
import useAuth from '../../Auth/useAuth';
import Swal from 'sweetalert2';

const useAdvertisement = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // --- 1. Fetch ALL of the seller's own medicines ---
  const { data: allSellerMedicines = [], isLoading: isMedicinesLoading } =
    useQuery({
      queryKey: ['allSellerMedicinesForAds', user?.email],
      enabled: !!user?.email,
      queryFn: async () => {
        if (!user?.email) return [];
        const { data } = await axiosSecure.get(
          `/medicines?sellerEmail=${user.email}`,
        );
        return data.medicines || [];
      },
    });

  // --- 2. Fetch ads ALREADY submitted by this seller ---
  const { data: submittedAds = [], isLoading: isAdsLoading } = useQuery({
    queryKey: ['submittedAds', user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      if (!user?.email) return [];
      const { data } = await axiosSecure.get(`/ads?sellerEmail=${user.email}`);
      return data;
    },
  });

  // ✅ THE FIX: Create a new list of medicines that can be advertised.
  // This list excludes any medicine that has already been submitted.
  const availableMedicines = useMemo(() => {
    if (!allSellerMedicines.length || !submittedAds.length) {
      return allSellerMedicines;
    }
    // Get a list of IDs of medicines that are already in an ad request
    const submittedMedicineIds = new Set(
      submittedAds.map((ad) => ad.medicineId),
    );
    // Filter the main medicine list to exclude those IDs
    return allSellerMedicines.filter(
      (med) => !submittedMedicineIds.has(med._id),
    );
  }, [allSellerMedicines, submittedAds]);

  // --- 3. Mutation to submit a new ad request ---
  const { mutateAsync: submitAd, isPending: isSubmittingAd } = useMutation({
    mutationFn: async (adPayload) => {
      const { data } = await axiosSecure.post('/ads', adPayload);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['submittedAds'] });
      queryClient.invalidateQueries({ queryKey: ['allSellerMedicinesForAds'] });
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
    sellerMedicines: availableMedicines,
    submittedAds,
    isLoading: isMedicinesLoading || isAdsLoading,
    submitAd,
    isSubmittingAd,
  };
};

export default useAdvertisement;
