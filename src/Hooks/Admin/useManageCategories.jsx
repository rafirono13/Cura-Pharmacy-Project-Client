import React from 'react';
import useAxiosSecure from '../useAxiosSecure';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';

const useManageCategories = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  // Fetch all the categories
  const {
    data: categories = [],
    isLoading,
    error: categoriesError,
  } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await axiosSecure.get('/categories');
      return data;
    },
  });
  // mutation to add a new category
  const { mutateAsync: addCategory, isPending: isAddingCategory } = useMutation(
    {
      mutationFn: async (newCategoryName) => {
        // The payload is a simple object with the name
        const { data } = await axiosSecure.post('/categories', {
          name: newCategoryName,
        });
        return data;
      },
      onSuccess: () => {
        // When a new category is added, refetch the list
        queryClient.invalidateQueries({ queryKey: ['categories'] });
        Swal.fire({
          title: 'Success!',
          text: 'The new category has been added.',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        });
      },
      onError: (error) => {
        console.error('Error adding category:', error);
        Swal.fire({
          title: 'Error!',
          text: 'Failed to add the category. Please try again.',
          icon: 'error',
        });
      },
    },
  );
  // mutation to delete a category
  const { mutateAsync: deleteCategory, isPending: isDeletingCategory } =
    useMutation({
      mutationFn: async (categoryId) => {
        const { data } = await axiosSecure.delete(`/categories/${categoryId}`);
        return data;
      },
      onSuccess: () => {
        // After deleting, refetch the list
        queryClient.invalidateQueries({ queryKey: ['categories'] });
        Swal.fire({
          title: 'Deleted!',
          text: 'The category has been removed.',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        });
      },
      onError: (error) => {
        console.error('Error deleting category:', error);
        Swal.fire({
          title: 'Oops!',
          text: 'Could not delete the category. It might be in use.',
          icon: 'error',
        });
      },
    });

  return {
    categories,
    isLoading,
    categoriesError,
    addCategory,
    isAddingCategory,
    deleteCategory,
    isDeletingCategory,
  };
};

export default useManageCategories;
