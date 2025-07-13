import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../useAxiosSecure';

const useManageUsers = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // 1. Fetch all users
  const {
    data: users = [],
    isLoading: isUsersLoading,
    refetch,
  } = useQuery({
    queryKey: ['usersForAdmin'],
    queryFn: async () => {
      const { data } = await axiosSecure.get('/users');
      return data;
    },
  });

  // 2. Mutation to update a user's role
  const { mutateAsync: updateUserRole, isPending: isUpdatingRole } =
    useMutation({
      mutationFn: async ({ userId, newRole }) => {
        const { data } = await axiosSecure.patch(`/users/${userId}/role`, {
          role: newRole,
        });
        return data;
      },
      onSuccess: () => {
        // When a role is updated, refetch the user list to show the change
        queryClient.invalidateQueries({ queryKey: ['usersForAdmin'] });
        Swal.fire({
          title: 'Success!',
          text: 'User role has been updated.',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        });
      },
      onError: (error) => {
        console.error('Failed to update role:', error);
        Swal.fire({
          title: 'Update Failed',
          text: 'Could not update the user role. Please try again.',
          icon: 'error',
        });
      },
    });

  return {
    users,
    isUsersLoading,
    refetchUsers: refetch,
    updateUserRole,
    isUpdatingRole,
  };
};

export default useManageUsers;
