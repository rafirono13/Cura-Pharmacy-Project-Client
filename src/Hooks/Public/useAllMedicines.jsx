import { useQuery } from '@tanstack/react-query';
import AxiosPublic from '../../Config/AxiosPublic';

const useAllMedicines = () => {
  const {
    data: medicines = [],
    isLoading: isMedicinesLoading,
    error: medicinesError,
  } = useQuery({
    queryKey: ['medicines'],
    queryFn: async () => {
      const { data } = await AxiosPublic.get('/medicines');
      return data;
    },
  });
  return {
    medicines,
    isMedicinesLoading,
    medicinesError,
  };
};

export default useAllMedicines;
