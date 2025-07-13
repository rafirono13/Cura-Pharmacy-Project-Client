import React from 'react';
import { Link, useNavigate } from 'react-router';
import logo from '../../assets/Logo.png';
import {
  ShoppingCart,
  Menu,
  Home,
  Store,
  LogIn,
  UserCog,
  LayoutDashboard,
  LogOut,
} from 'lucide-react';
import useAuth from '../../Auth/useAuth';

const Navbar = () => {
  const { user, logOut, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logOut();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  // Dummy handlers for now
  const handleUpdateProfile = () => {
    console.log('Navigate to Update Profile');
    navigate('/dashboard/user-profile');
  };

  const handleDashboard = () => {
    console.log('Navigate to Dashboard');
    navigate('/dashboard');
  };

  const handleLanguageChange = (lang) => {
    console.log(`Language changed to: ${lang}`);
  };

  // A simple loading indicator
  if (loading) {
    return (
      <nav className="sticky top-0 z-50 navbar flex items-center justify-center rounded-box bg-white p-4 shadow-lg">
        <span className="loading loading-spinner text-lime-500"></span>
      </nav>
    );
  }

  return (
    <nav className="navbar rounded-box bg-white px-4 py-2 shadow-2xl">
      <div className="navbar-start flex items-center">
        {/* Mobile menu dropdown */}
        <div className="dropdown lg:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <Menu className="h-5 w-5" />
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu z-[1] mt-3 w-52 menu-md rounded-box bg-base-100 p-2 shadow"
          >
            <li>
              <Link
                to="/"
                className="flex items-center rounded-md hover:bg-[#E9EDC9]"
              >
                <Home className="mr-2 h-4 w-4" />
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className="flex items-center rounded-md hover:bg-[#E9EDC9]"
              >
                <Store className="mr-2 h-4 w-4" />
                Shop
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className="flex items-center rounded-md hover:bg-[#E9EDC9]"
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                Cart
              </Link>
            </li>
            {/* Language dropdown for mobile */}
            <li>
              <details>
                <summary className="flex items-center rounded-md hover:bg-[#E9EDC9]">
                  Languages
                </summary>
                <ul className="z-[1] rounded-t-none bg-base-100 p-2">
                  <li>
                    <a onClick={() => handleLanguageChange('en')}>English</a>
                  </li>
                  <li>
                    <a onClick={() => handleLanguageChange('bn')}>Bangla</a>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
        </div>
        {/* Logo and Website Name */}
        <div className="ml-2 flex items-center gap-2">
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Cura Logo"
              className="h-14 w-14 rounded-full"
            />
            <span className="text-2xl font-bold text-[#333]">Cura</span>
          </Link>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link
              to="/"
              className="flex items-center rounded-md font-medium text-gray-700 hover:bg-[#E9EDC9]"
            >
              <Home className="mr-1 h-4 w-4" />
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/shop"
              className="flex items-center rounded-md font-medium text-gray-700 hover:bg-[#E9EDC9]"
            >
              <Store className="mr-1 h-4 w-4" />
              Shop
            </Link>
          </li>
          {/* Language dropdown for desktop */}
          <li>
            <details>
              <summary className="flex items-center rounded-md font-medium text-gray-700 hover:bg-[#E9EDC9]">
                Languages
              </summary>
              <ul className="z-[1] rounded-t-none bg-base-100 px-2">
                <li>
                  <a onClick={() => handleLanguageChange('en')}>English</a>
                </li>
                <li>
                  <a onClick={() => handleLanguageChange('bn')}>Bangla</a>
                </li>
              </ul>
            </details>
          </li>
        </ul>
      </div>
      <div className="navbar-end flex items-center gap-3">
        {/* Cart icon for desktop */}
        <div className="hidden lg:block">
          <Link to="/cart">
            <button className="btn btn-circle btn-ghost hover:bg-[#E9EDC9]">
              <ShoppingCart className="h-5 w-5" />
            </button>
          </Link>
        </div>

        {/* Conditional User Section */}
        {user ? (
          // --- USER IS LOGGED IN ---
          <div
            className="tooltip dropdown tooltip-bottom dropdown-end z-[1]"
            data-tip={user.displayName || 'User Menu'}
          >
            <div
              tabIndex={0}
              role="button"
              className="btn avatar btn-circle btn-ghost"
            >
              <div className="w-10 rounded-full ring ring-[#CCD5AE] ring-offset-2 ring-offset-base-100">
                {/* Use real profile pic, with a fallback */}
                <img
                  alt="User Profile"
                  src={user.photoURL || 'https://placehold.co/40x40?text=U'}
                />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu z-[1] mt-3 w-52 menu-md rounded-box bg-base-100 p-2 shadow"
            >
              <li className="p-2 font-bold">{user.displayName}</li>
              <div className="divider m-0"></div>
              <li>
                <a
                  onClick={handleUpdateProfile}
                  className="flex items-center rounded-md hover:bg-[#E9EDC9]"
                >
                  <UserCog className="mr-2 h-4 w-4" />
                  Update Profile
                </a>
              </li>
              <li>
                <a
                  onClick={handleDashboard}
                  className="flex items-center rounded-md hover:bg-[#E9EDC9]"
                >
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                </a>
              </li>
              <li>
                <a
                  onClick={handleLogout}
                  className="flex items-center rounded-md text-red-600 hover:bg-red-100"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </a>
              </li>
            </ul>
          </div>
        ) : (
          // --- USER IS LOGGED OUT ---
          <Link
            to="/auth/register"
            className="tooltip btn tooltip-bottom rounded-md bg-lime-300 hover:opacity-90"
            data-tip="Sign up for free!"
          >
            <LogIn className="mr-2 h-4 w-4" />
            Join Us
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
