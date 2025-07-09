import axios from 'axios';
import { useEffect } from 'react';
import useAuth from '../Auth/useAuth';
import { useNavigate } from 'react-router';

// Create a new Axios instance with a base URL
const axiosSecure = axios.create({
  baseURL: 'http://localhost:5000', // Your backend URL
});

const useAxiosSecure = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Intercept requests to add the Authorization header
    const requestInterceptor = axiosSecure.interceptors.request.use(
      async (config) => {
        if (user && user.accessToken) {
          // Add the token to the headers for every secured request
          config.headers.Authorization = `Bearer ${user.accessToken}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      },
    );

    // 2. Intercept responses to handle auth errors
    const responseInterceptor = axiosSecure.interceptors.response.use(
      (response) => response, // If the response is successful, just return it
      async (error) => {
        const status = error.response?.status;
        // If the error is 401 (Unauthorized) or 403 (Forbidden)
        if (status === 401 || status === 403) {
          // Log the user out and redirect to the login page
          await logOut();
          navigate('/auth/login');
        }
        return Promise.reject(error);
      },
    );

    // Cleanup function to remove interceptors when the component unmounts
    return () => {
      axiosSecure.interceptors.request.eject(requestInterceptor);
      axiosSecure.interceptors.response.eject(responseInterceptor);
    };
  }, [user, logOut, navigate]);

  return axiosSecure;
};

export default useAxiosSecure;
