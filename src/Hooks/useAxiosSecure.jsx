import axios from 'axios';
import { useEffect } from 'react';
import useAuth from '../Auth/useAuth';
import { useNavigate } from 'react-router';

const axiosSecure = axios.create({
  baseURL: 'http://localhost:5000',
});

const useAxiosSecure = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const requestInterceptor = axiosSecure.interceptors.request.use(
      async (config) => {
        if (user && user.accessToken) {
          config.headers.Authorization = `Bearer ${user.accessToken}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      },
    );

    const responseInterceptor = axiosSecure.interceptors.response.use(
      (response) => response,
      async (error) => {
        const status = error.response?.status;

        // If the error is 401 (Unauthorized - bad/expired token)
        if (status === 401) {
          // Log the user out and redirect to the login page
          await logOut();
          navigate('/auth/login');
        }
        // If the error is 403 (Forbidden - user is logged in but lacks permissions)
        else if (status === 403) {
          // Redirect to the dedicated forbidden page
          navigate('/unauthorized');
        }
        return Promise.reject(error);
      },
    );

    return () => {
      axiosSecure.interceptors.request.eject(requestInterceptor);
      axiosSecure.interceptors.response.eject(responseInterceptor);
    };
  }, [user, logOut, navigate]);

  return axiosSecure;
};

export default useAxiosSecure;
