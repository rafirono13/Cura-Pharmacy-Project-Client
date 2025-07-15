import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../useAxiosSecure';

const useManageAllMedicines = () => {
  const axiosSecure = useAxiosSecure();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const { data: medicinesData = {}, isLoading } = useQuery({
    queryKey: ['all-medicines-admin', search, page, limit],
    queryFn: async () => {
      const { data } = await axiosSecure.get('/medicines', {
        params: {
          search,
          page,
          limit,
        },
      });
      return data;
    },
    keepPreviousData: true,
  });

  return {
    medicinesData,
    isLoading,
    search,
    setSearch,
    page,
    setPage,
  };
};

export default useManageAllMedicines;
