import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  MdPerson,
  MdEmail,
  MdImage,
  MdLock,
  MdPersonAdd,
  MdLogin,
} from 'react-icons/md';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router';
import useAuth from './../../../Auth/useAuth';
import useSaveUser from '../../../Hooks/useSaveUser';

const Register = () => {
  const { createUser, updateUserProfile, googleSignIn, githubSignIn, user } =
    useAuth();
  const { saveUser, isSavingUser } = useSaveUser();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const [registerError, setRegisterError] = useState('');

  const password = watch('password', '');

  const handleRegister = async (data) => {
    setRegisterError('');
    console.log('Register Data:', data);
    try {
      // Creating User
      const result = await createUser(data.email, data.password);
      console.log('Firebase user created:', result.user);
      // Updating User Profile
      await updateUserProfile(data.username, data.photoURL);
      // Saving User info to DB
      const userDataToSave = {
        username: data.username,
        email: data.email,
        photoURL: data.photoURL,
        role: data.role,
        uid: result.user.uid,
        creationTime: result.user.metadata.creationTime,
        lastSignInTime: result.user.metadata.lastSignInTime,
      };
      await saveUser(userDataToSave);
    } catch (error) {
      setRegisterError(error.message);
    }
  };

  const handleGoogleSignIn = async () => {
    setRegisterError('');
    try {
      const result = await googleSignIn();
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
      console.error('Google Sign-In Error:', error);
    }
  };

  const handleGitHubSignIn = async () => {
    setRegisterError('');
    console.log('GitHub Sign-In Clicked (from Register)');
    try {
      const result = await githubSignIn();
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
      console.error('GitHub Sign-In Error:', error);
    }
  };

  useEffect(() => {
    // If the user object exists, it means onAuthStateChanged has fired
    // and the user is successfully logged in.
    if (user) {
      // Now it's safe to navigate.
      navigate('/');
    }
  }, [user, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-4">
      <div className="card w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl lg:max-w-3xl">
        <div className="card-body p-8">
          <h2 className="mb-8 text-center text-4xl font-extrabold tracking-tight text-gray-800">
            Register
          </h2>
          <form onSubmit={handleSubmit(handleRegister)} className="space-y-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
              {/* Username Field */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2 font-medium text-gray-700">
                    <MdPerson className="text-xl text-lime-600" /> Username
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="Choose a username"
                  className="input-bordered input w-full rounded-lg text-gray-800 transition-all duration-300 ease-in-out focus:border-[#CCD5AE] focus:ring-2 focus:ring-[#CCD5AE] focus:outline-none"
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

              {/* Email Field */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2 font-medium text-gray-700">
                    <MdEmail className="text-xl text-lime-600" /> Email
                  </span>
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="input-bordered input w-full rounded-lg text-gray-800 transition-all duration-300 ease-in-out focus:border-[#CCD5AE] focus:ring-2 focus:ring-[#CCD5AE] focus:outline-none"
                  {...register('email', { required: 'Email is required' })}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Photo URL Field */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2 font-medium text-gray-700">
                    <MdImage className="text-xl text-lime-600" /> Photo URL
                  </span>
                </label>
                <input
                  type="url"
                  placeholder="https://example.com/your-photo.jpg"
                  className="input-bordered input w-full rounded-lg text-gray-800 transition-all duration-300 ease-in-out focus:border-[#CCD5AE] focus:ring-2 focus:ring-[#CCD5AE] focus:outline-none"
                  {...register('photoURL', {
                    required: 'Photo URL is required',
                  })}
                />
                {errors.photoURL && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.photoURL.message}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2 font-medium text-gray-700">
                    <MdLock className="text-xl text-lime-600" /> Password
                  </span>
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="input-bordered input w-full rounded-lg text-gray-800 transition-all duration-300 ease-in-out focus:border-[#CCD5AE] focus:ring-2 focus:ring-[#CCD5AE] focus:outline-none"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                    pattern: {
                      value: /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9]).{6,}$/,
                      message:
                        'Password must have at least one uppercase letter, one number, and one special character.',
                    },
                  })}
                />
                {errors.password && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Confirm Password Field */}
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
                  className="input-bordered input w-full rounded-lg text-gray-800 transition-all duration-300 ease-in-out focus:border-[#CCD5AE] focus:ring-2 focus:ring-[#CCD5AE] focus:outline-none"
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

              {/* Role Selection */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2 font-medium text-gray-700">
                    <MdPersonAdd className="text-xl text-lime-600" /> Select
                    Role
                  </span>
                </label>
                <select
                  className="select-bordered select w-full rounded-lg text-gray-800 transition-all duration-300 ease-in-out focus:border-[#CCD5AE] focus:ring-2 focus:ring-[#CCD5AE] focus:outline-none"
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
            </div>{' '}
            {/* End of grid container */}
            {/* Display registration error (full width below grid) */}
            {registerError && (
              <div
                role="alert"
                className="alert rounded-lg alert-error text-sm"
              >
                <span>{registerError}</span>
              </div>
            )}
            {/* Register Button */}
            <div className="form-control mt-6">
              <button
                type="submit"
                disabled={isSavingUser}
                className="btn btn-block transform rounded-lg border-none bg-lime-300 text-lg font-bold text-gray-900 transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#E9EDC9]"
              >
                <MdLogin className="text-2xl" /> Register
              </button>
            </div>
          </form>

          <div className="divider my-8 font-semibold text-gray-500">
            OR CONTINUE WITH
          </div>

          {/* Social Login/Signup */}
          <div className="space-y-4">
            <button
              onClick={handleGoogleSignIn}
              className="btn flex btn-block transform items-center gap-3 rounded-lg border-gray-300 font-medium text-gray-700 transition-all duration-300 ease-in-out btn-outline hover:scale-105 hover:border-gray-400 hover:bg-gray-50"
            >
              <FcGoogle className="text-2xl" /> Google
            </button>
            <button
              onClick={handleGitHubSignIn}
              className="btn flex btn-block transform items-center gap-3 rounded-lg border-gray-300 font-medium text-gray-700 transition-all duration-300 ease-in-out btn-outline hover:scale-105 hover:border-gray-400 hover:bg-gray-50"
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
