import { useMutation } from '@tanstack/react-query';
import useAxiosSecure from './useAxiosSecure';

const useSaveUser = () => {
  const axiosSecure = useAxiosSecure();

  // The 'saveUser' function now accepts a 'userPayload' object directly.
  // It no longer needs to access AuthContext, which fixes the timing issue.
  const { mutateAsync: saveUser, isPending: isSavingUser } = useMutation({
    mutationFn: async (userPayload) => {
      // It simply takes the payload that your component gives it and sends it.
      // This payload is the 'userData' object you already built in your
      // Login.jsx and Register.jsx handlers.
      const { data } = await axiosSecure.post('/users', userPayload);
      return data;
    },
    onSuccess: (data) => {
      // The backend sends { insertedId: null } if the user already exists.
      // We can use this to provide a better console log.
      if (data.insertedId) {
        console.log('✅ New user has been saved to the database:', data);
      } else {
        console.log(
          '✅ User already exists in the database. Login successful.',
        );
      }
    },
    onError: (error) => {
      // This will now catch any real network or server errors.
      console.error(
        '❌ An error occurred while saving the user to the database:',
        error.response?.data?.message || error.message,
      );
    },
  });

  // The hook returns the same things as before.
  return { saveUser, isSavingUser };
};

export default useSaveUser;
