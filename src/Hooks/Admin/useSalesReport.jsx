import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../useAxiosSecure';

const toYYYYMMDD = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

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

      // --- Send dates in a timezone-neutral format ---
      const { data } = await axiosSecure.get('/sales-report', {
        params: {
          startDate: toYYYYMMDD(startDate),
          endDate: toYYYYMMDD(endDate),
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
