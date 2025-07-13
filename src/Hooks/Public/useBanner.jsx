import { useQuery } from '@tanstack/react-query';
import AxiosPublic from './../../Config/AxiosPublic';

const useBanners = () => {
  const {
    data: banners = [],
    isLoading: isBannersLoading,
    error: bannersError,
  } = useQuery({
    queryKey: ['banners'],
    queryFn: async () => {
      const { data } = await AxiosPublic.get('/banners');
      return data;
    },
  });

  return {
    banners,
    isBannersLoading,
    bannersError,
  };
};

export default useBanners;
