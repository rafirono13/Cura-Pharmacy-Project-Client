import React from 'react';
import { useForm } from 'react-hook-form';
import { Plus, Trash2, Loader2, List } from 'lucide-react';
import Swal from 'sweetalert2';
import useManageCategories from '../../../../Hooks/Admin/useManageCategories';

const ManageCategory = () => {
  const {
    categories,
    isLoading,
    addCategory,
    isAddingCategory,
    deleteCategory,
    isDeletingCategory,
  } = useManageCategories();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleAddCategory = (data) => {
    addCategory(data.categoryName).then(() => {
      reset(); // Clear the form on success
    });
  };

  const handleDeleteCategory = (category) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete the "${category.name}" category. This cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) {
        deleteCategory(category._id);
      }
    });
  };

  if (isLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* --- Add Category Form --- */}
      <div className="w-full rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <h2 className="text-3xl font-bold text-gray-800">Add New Category</h2>
        <p className="mt-1 mb-6 text-gray-500">
          Create a new category for medicines.
        </p>
        <form
          onSubmit={handleSubmit(handleAddCategory)}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <div className="form-control w-full">
            <input
              type="text"
              placeholder="e.g., Ointment"
              className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
              {...register('categoryName', {
                required: 'Category name cannot be empty.',
              })}
            />
            {errors.categoryName && (
              <p className="mt-1 text-sm text-red-500">
                {errors.categoryName.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={isAddingCategory}
            className="btn bg-lime-300 text-gray-900 hover:bg-lime-400"
          >
            {isAddingCategory ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <Plus className="h-6 w-6" />
            )}
            Add
          </button>
        </form>
      </div>

      {/* --- Existing Categories Table --- */}
      <div className="w-full rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <h2 className="text-3xl font-bold text-gray-800">
          Existing Categories
        </h2>
        <div className="mt-6 overflow-x-auto rounded-lg border border-gray-200">
          <table className="table w-full">
            <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
              <tr>
                <th>Category Name</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {categories.length > 0 ? (
                categories.map((cat) => (
                  <tr key={cat._id} className="hover:bg-gray-50">
                    <td className="font-medium">{cat.name}</td>
                    <td className="text-center">
                      <button
                        onClick={() => handleDeleteCategory(cat)}
                        disabled={isDeletingCategory}
                        className="btn text-red-500 btn-ghost btn-sm"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="2" className="py-12 text-center">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <List size={40} className="text-gray-400" />
                      <h3 className="text-lg font-semibold text-gray-600">
                        No Categories Found
                      </h3>
                      <p className="text-gray-500">
                        Use the form above to add the first category.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageCategory;
