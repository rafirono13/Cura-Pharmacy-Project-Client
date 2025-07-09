import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { MdEmail, MdLock, MdLogin } from 'react-icons/md';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router';
import useAuth from '../../../Auth/useAuth';
import useSaveUser from '../../../Hooks/useSaveUser';

const Login = () => {
  const { signInUser, googleSignIn, githubSignIn, user } = useAuth();
  const { saveUser } = useSaveUser();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [loginError, setLoginError] = useState('');

  // Email & Password login remains the same
  const handleLogin = async (data) => {
    setLoginError('');
    try {
      await signInUser(data.email, data.password);
    } catch (error) {
      setLoginError('Invalid email or password. Please try again.');
      console.error('Login Error:', error);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoginError('');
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
      setLoginError(error.message);
      console.error('Google Sign-In Error:', error);
    }
  };

  // ✅ 4. Updated GitHub Sign-In Handler
  const handleGitHubSignIn = async () => {
    setLoginError('');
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
      setLoginError(error.message);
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
      <div className="card w-full max-w-md overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="card-body p-8">
          <h2 className="mb-8 text-center text-4xl font-extrabold tracking-tight text-gray-800">
            Login
          </h2>
          <form onSubmit={handleSubmit(handleLogin)} className="space-y-6">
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
                {...register('password', { required: 'Password is required' })}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Display login error */}
            {loginError && (
              <div
                role="alert"
                className="alert rounded-lg alert-error text-sm"
              >
                <span>{loginError}</span>
              </div>
            )}

            {/* Login Button */}
            <div className="form-control mt-6">
              <button
                type="submit"
                className="btn btn-block transform rounded-lg border-none bg-lime-300 text-lg font-bold text-gray-900 transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#E9EDC9]"
              >
                <MdLogin className="text-2xl" /> Login
              </button>
            </div>
          </form>

          <div className="divider my-8 font-semibold text-gray-500">
            OR CONTINUE WITH
          </div>

          {/* Social Login */}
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
            Don't have an account?{' '}
            <Link
              to="/auth/register"
              className="font-bold text-lime-600 hover:underline"
            >
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
