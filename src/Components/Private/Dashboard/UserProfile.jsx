import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { User, Mail, Image as ImageIcon, Save, Loader2 } from 'lucide-react';
import useAuth from '../../../Auth/useAuth';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const UserProfile = () => {
  const { user, updateUserProfile, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [isUpdating, setIsUpdating] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm({
    // Pre-fill the form with the current user's data
    defaultValues: {
      username: user?.displayName || '',
      photoURL: user?.photoURL || '',
    },
  });

  const handleProfileUpdate = async (data) => {
    setIsUpdating(true);
    try {
      // 1. Update Firebase Profile (for auth state and navbar avatar)
      await updateUserProfile(data.username, data.photoURL);

      // 2. Update the user record in your MongoDB database
      await axiosSecure.patch(`/users/profile/${user.email}`, {
        username: data.username,
        photoURL: data.photoURL,
      });

      Swal.fire({
        title: 'Success!',
        text: 'Your profile has been updated.',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error('Profile update failed:', error);
      Swal.fire({
        title: 'Error!',
        text: 'Could not update your profile. Please try again.',
        icon: 'error',
      });
    } finally {
      setIsUpdating(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-lg sm:p-8">
      <div className="flex flex-col items-center text-center">
        <div className="avatar mb-4">
          <div className="w-32 rounded-full ring ring-lime-300 ring-offset-2 ring-offset-base-100">
            <img
              src={user?.photoURL || 'https://placehold.co/128x128?text=U'}
              alt="User Avatar"
            />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-gray-800">
          {user?.displayName}
        </h2>
        <p className="text-gray-500">{user?.email}</p>
      </div>

      <div className="divider my-8">Update Information</div>

      <form onSubmit={handleSubmit(handleProfileUpdate)} className="space-y-6">
        {/* Username Field */}
        <div className="form-control">
          <label className="label font-medium text-gray-700">Username</label>
          <div className="relative">
            <User
              className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              className="input-bordered input w-full pl-10"
              {...register('username', { required: 'Username is required' })}
            />
          </div>
          {errors.username && (
            <p className="mt-1 text-sm text-red-500">
              {errors.username.message}
            </p>
          )}
        </div>

        {/* Photo URL Field */}
        <div className="form-control">
          <label className="label font-medium text-gray-700">Photo URL</label>
          <div className="relative">
            <ImageIcon
              className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="url"
              className="input-bordered input w-full pl-10"
              {...register('photoURL', {
                required: 'A valid photo URL is required',
              })}
            />
          </div>
          {errors.photoURL && (
            <p className="mt-1 text-sm text-red-500">
              {errors.photoURL.message}
            </p>
          )}
        </div>

        {/* Email Field (Disabled) */}
        <div className="form-control">
          <label className="label font-medium text-gray-700">
            Email (Cannot be changed)
          </label>
          <div className="relative">
            <Mail
              className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="email"
              defaultValue={user?.email}
              className="input-bordered input w-full bg-gray-100 pl-10"
              disabled
            />
          </div>
        </div>

        <div className="form-control pt-4">
          <button
            type="submit"
            disabled={!isDirty || isUpdating}
            className="btn btn-block bg-lime-300 text-gray-900 hover:bg-lime-400 disabled:bg-gray-300"
          >
            {isUpdating ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <Save className="h-6 w-6" />
            )}
            {isUpdating ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserProfile;
