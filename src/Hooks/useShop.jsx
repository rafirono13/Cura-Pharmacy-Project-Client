import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import AxiosPublic from '../Config/AxiosPublic';

const useShop = () => {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState(''); // 'asc', 'desc', or ''
  const [page, setPage] = useState(1);
  const [limit] = useState(10); // Items per page

  const { data: shopData = {}, isLoading: isShopLoading } = useQuery({
    queryKey: ['shop-medicines', search, sort, page, limit],
    queryFn: async () => {
      const { data } = await AxiosPublic.get('/medicines', {
        params: {
          search,
          sort,
          page,
          limit,
        },
      });
      return data;
    },
    keepPreviousData: true, // Important for a smooth pagination experience
  });

  return {
    shopData,
    isShopLoading,
    search,
    setSearch,
    sort,
    setSort,
    page,
    setPage,
  };
};

export default useShop;
