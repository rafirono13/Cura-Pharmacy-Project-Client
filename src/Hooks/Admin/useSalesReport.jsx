import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../useAxiosSecure';

const useSalesReport = (startDate, endDate) => {
  const axiosSecure = useAxiosSecure();

  const {
    data: reportData = [],
    isLoading: isReportLoading,
    error: reportError,
  } = useQuery({
    queryKey: ['salesReport', startDate, endDate],
    queryFn: async () => {
      if (!startDate || !endDate) {
        return [];
      }
      const { data } = await axiosSecure.get('/sales-report', {
        params: {
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
        },
      });
      return data;
    },

    enabled: !!startDate && !!endDate,
    staleTime: 0,
  });

  return {
    reportData,
    isReportLoading,
    reportError,
  };
};

export default useSalesReport;
