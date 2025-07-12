import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  MdPerson,
  MdEmail,
  MdLock,
  MdPersonAdd,
  MdLogin,
  MdUpload,
  MdImage,
} from 'react-icons/md';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub, FaUserCircle, FaLink } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router';
import axios from 'axios';
import useAuth from './../../../Auth/useAuth';
import useSaveUser from '../../../Hooks/useSaveUser';

// --- Configuration ---
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`;

const Register = () => {
  const { createUser, updateUserProfile, googleSignIn, githubSignIn, user } =
    useAuth();
  const { saveUser, isSavingUser } = useSaveUser();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  const [registerError, setRegisterError] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [imageInputType, setImageInputType] = useState('file'); // 'file' or 'url'

  // Watch for changes to update the preview
  const avatarFile = watch('avatarFile');
  const imageUrlValue = watch('photoURL');

  useEffect(() => {
    if (imageInputType === 'file' && avatarFile && avatarFile.length > 0) {
      const file = avatarFile[0];
      const tempUrl = URL.createObjectURL(file);
      setPhotoURL(tempUrl);
      // Clean up the temporary URL when the component unmounts or the file changes
      return () => URL.revokeObjectURL(tempUrl);
    } else if (imageInputType === 'url' && imageUrlValue) {
      setPhotoURL(imageUrlValue);
    }
  }, [avatarFile, imageUrlValue, imageInputType]);

  const handleRegister = async (data) => {
    setRegisterError('');
    let finalPhotoURL = '';

    try {
      // --- 1. Handle Image Upload or URL ---
      if (imageInputType === 'file') {
        if (!data.avatarFile || data.avatarFile.length === 0) {
          throw new Error('Please select an image file to upload.');
        }
        setIsUploading(true);
        const formData = new FormData();
        formData.append('image', data.avatarFile[0]);
        const res = await axios.post(image_hosting_api, formData);
        setIsUploading(false);
        if (res.data.success) {
          finalPhotoURL = res.data.data.display_url;
        } else {
          throw new Error('Image upload failed. Please try another image.');
        }
      } else {
        if (!data.photoURL) {
          throw new Error('Please provide a valid image URL.');
        }
        finalPhotoURL = data.photoURL;
      }

      // --- 2. Create Firebase User ---
      const result = await createUser(data.email, data.password);

      // --- 3. Update Firebase Profile ---
      await updateUserProfile(data.username, finalPhotoURL);

      // --- 4. Save User to Database ---
      const userDataToSave = {
        username: data.username,
        email: data.email,
        photoURL: finalPhotoURL,
        role: data.role,
        uid: result.user.uid,
        creationTime: result.user.metadata.creationTime,
        lastSignInTime: result.user.metadata.lastSignInTime,
      };
      await saveUser(userDataToSave);
    } catch (error) {
      setIsUploading(false);
      if (error.code === 'auth/email-already-in-use') {
        setRegisterError('This email is already registered. Please log in.');
      } else {
        setRegisterError(
          error.message || 'Registration failed. Please try again.',
        );
      }
      console.error('Registration Error:', error);
    }
  };

  const handleSocialSignIn = async (provider) => {
    setRegisterError('');
    try {
      const result = await provider();
      const user = result.user;
      const userData = {
        username: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
        uid: user.uid,
        role: 'user',
        creationTime: user.metadata.creationTime,
        lastSignInTime: user.metadata.lastSignInTime,
      };
      await saveUser(userData);
    } catch (error) {
      setRegisterError(error.message);
      console.error('Social Sign-In Error:', error);
    }
  };

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const password = watch('password', '');

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-4">
      <div className="card w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl lg:max-w-3xl">
        <div className="card-body p-8">
          <h2 className="mb-4 text-center text-4xl font-extrabold tracking-tight text-gray-800">
            Create Your Account
          </h2>

          {/* --- Avatar Preview --- */}
          <div className="form-control flex items-center justify-center">
            <div className="avatar p-3">
              <div className="w-32 rounded-full ring-4 ring-lime-300 ring-offset-2 ring-offset-base-100">
                {photoURL ? (
                  <img src={photoURL} alt="Avatar Preview" />
                ) : (
                  <FaUserCircle className="h-full w-full text-gray-300" />
                )}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit(handleRegister)} className="space-y-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
              {/* --- Standard Inputs --- */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2 font-medium text-gray-700">
                    <MdPerson className="text-xl text-lime-600" /> Username
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="Choose a username"
                  className="input-bordered input w-full rounded-lg text-gray-800 focus:border-[#CCD5AE] focus:ring-2 focus:ring-[#CCD5AE]"
                  {...register('username', {
                    required: 'Username is required',
                  })}
                />
                {errors.username && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2 font-medium text-gray-700">
                    <MdEmail className="text-xl text-lime-600" /> Email
                  </span>
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="input-bordered input w-full rounded-lg text-gray-800 focus:border-[#CCD5AE] focus:ring-2 focus:ring-[#CCD5AE]"
                  {...register('email', { required: 'Email is required' })}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2 font-medium text-gray-700">
                    <MdLock className="text-xl text-lime-600" /> Password
                  </span>
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="input-bordered input w-full rounded-lg text-gray-800 focus:border-[#CCD5AE] focus:ring-2 focus:ring-[#CCD5AE]"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                    pattern: {
                      value: /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9]).{6,}$/,
                      message:
                        'Must include uppercase, number, and special character.',
                    },
                  })}
                />
                {errors.password && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2 font-medium text-gray-700">
                    <MdLock className="text-xl text-lime-600" /> Confirm
                    Password
                  </span>
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="input-bordered input w-full rounded-lg text-gray-800 focus:border-[#CCD5AE] focus:ring-2 focus:ring-[#CCD5AE]"
                  {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: (value) =>
                      value === password || 'Passwords do not match',
                  })}
                />
                {errors.confirmPassword && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* --- Image Input Section --- */}
              <div className="form-control space-y-4 md:col-span-2">
                <label className="label font-medium text-gray-700">
                  <MdImage className="text-xl text-lime-600" /> Profile Picture
                </label>
                <div className="join grid grid-cols-2">
                  <button
                    type="button"
                    className={`btn join-item ${imageInputType === 'file' ? 'btn-active' : ''}`}
                    onClick={() => setImageInputType('file')}
                  >
                    <MdUpload size={16} /> Upload File
                  </button>
                  <button
                    type="button"
                    className={`btn join-item ${imageInputType === 'url' ? 'btn-active' : ''}`}
                    onClick={() => setImageInputType('url')}
                  >
                    <FaLink size={16} /> Use URL
                  </button>
                </div>

                {imageInputType === 'file' ? (
                  <div>
                    <input
                      type="file"
                      className="file-input-bordered file-input w-full focus:border-lime-400 focus:ring-lime-400"
                      accept="image/png, image/jpeg, image/jpg"
                      {...register('avatarFile', {
                        required:
                          imageInputType === 'file'
                            ? 'A profile picture is required.'
                            : false,
                      })}
                    />
                    {errors.avatarFile && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.avatarFile.message}
                      </p>
                    )}
                  </div>
                ) : (
                  <div>
                    <input
                      type="url"
                      placeholder="https://example.com/your-photo.jpg"
                      className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
                      {...register('photoURL', {
                        required:
                          imageInputType === 'url'
                            ? 'An image URL is required.'
                            : false,
                        pattern: {
                          value:
                            /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/i,
                          message: 'Please enter a valid image URL.',
                        },
                      })}
                    />
                    {errors.photoURL && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.photoURL.message}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* --- Role Selection --- */}
              <div className="form-control md:col-span-2">
                <label className="label">
                  <span className="label-text flex items-center gap-2 font-medium text-gray-700">
                    <MdPersonAdd className="text-xl text-lime-600" /> Select
                    Role
                  </span>
                </label>
                <select
                  className="select-bordered select w-full rounded-lg text-gray-800 focus:border-[#CCD5AE] focus:ring-2 focus:ring-[#CCD5AE]"
                  {...register('role', { required: 'Role is required' })}
                  defaultValue="user"
                >
                  <option value="user">User</option>
                  <option value="seller">Seller</option>
                </select>
                {errors.role && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.role.message}
                  </p>
                )}
              </div>
            </div>

            {registerError && (
              <div
                role="alert"
                className="alert rounded-lg alert-error text-sm"
              >
                <span>{registerError}</span>
              </div>
            )}

            <div className="form-control mt-6">
              <button
                type="submit"
                disabled={isSavingUser || isUploading}
                className="btn btn-block transform rounded-lg border-none bg-lime-300 text-lg font-bold text-gray-900 transition-all hover:scale-105 hover:bg-[#E9EDC9] disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                {isUploading ? (
                  <span className="loading loading-spinner"></span>
                ) : (
                  <MdLogin className="text-2xl" />
                )}
                {isUploading
                  ? 'Uploading...'
                  : isSavingUser
                    ? 'Saving Profile...'
                    : 'Register'}
              </button>
            </div>
          </form>

          <div className="divider my-8 font-semibold text-gray-500">
            OR CONTINUE WITH
          </div>

          <div className="space-y-4">
            <button
              onClick={() => handleSocialSignIn(googleSignIn)}
              className="btn btn-block transform items-center gap-3 rounded-lg border-gray-300 font-medium text-gray-700 transition-all btn-outline hover:scale-105 hover:border-gray-400 hover:bg-gray-50"
            >
              <FcGoogle className="text-2xl" /> Google
            </button>
            <button
              onClick={() => handleSocialSignIn(githubSignIn)}
              className="btn btn-block transform items-center gap-3 rounded-lg border-gray-300 font-medium text-gray-700 transition-all btn-outline hover:scale-105 hover:border-gray-400 hover:bg-gray-50"
            >
              <FaGithub className="text-2xl" /> GitHub
            </button>
          </div>

          <p className="mt-8 text-center text-base text-gray-600">
            Already have an account?{' '}
            <Link
              to="/auth/login"
              className="font-bold text-lime-600 hover:underline"
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
