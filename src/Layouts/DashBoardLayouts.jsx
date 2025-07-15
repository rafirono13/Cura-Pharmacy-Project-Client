import { Outlet, NavLink, Link, useNavigate } from 'react-router';
import {
  Menu,
  X,
  PlusCircle,
  List,
  DollarSign,
  BarChart2,
  LayoutGrid,
  Users,
  LogOut,
  UserCog,
  ShieldCheck,
  PackageSearch,
  ChartBarStacked,
} from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/Logo.png';
import useUserRole from './../Hooks/useUserRole';
import useAuth from '../Auth/useAuth';

const DashBoardLayouts = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user, logOut, loading } = useAuth();
  const { role, isRoleLoading } = useUserRole();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logOut();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  const baseLinkStyle =
    'flex items-center gap-3 rounded-lg px-3 py-2 text-gray-600 transition-all hover:text-gray-900 font-medium';
  const activeLinkStyle = 'bg-lime-100 text-lime-800';
  const dividerStyle = 'my-2 border-t border-gray-200';
  const headerStyle =
    'px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-400';

  const adminLinks = (
    <>
      <NavLink
        to="/dashboard/admin/manage-users"
        className={({ isActive }) =>
          `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
        }
      >
        <Users className="h-4 w-4" /> Manage Users
      </NavLink>
      <NavLink
        to="/dashboard/admin/manage-category"
        className={({ isActive }) =>
          `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
        }
      >
        <ChartBarStacked className="h-4 w-4" /> Manage Category
      </NavLink>
      <NavLink
        to="/dashboard/admin/manage-all-medicines"
        className={({ isActive }) =>
          `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
        }
      >
        <PackageSearch className="h-4 w-4" /> Manage Medicines
      </NavLink>
      <NavLink
        to="/dashboard/admin/payment-management"
        className={({ isActive }) =>
          `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
        }
      >
        <DollarSign className="h-4 w-4" /> Payment Management
      </NavLink>
      <NavLink
        to="/dashboard/admin/sales-report"
        className={({ isActive }) =>
          `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
        }
      >
        <BarChart2 className="h-4 w-4" /> Sales Report
      </NavLink>
      <NavLink
        to="/dashboard/admin/manage-banners"
        className={({ isActive }) =>
          `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
        }
      >
        <ShieldCheck className="h-4 w-4" /> Manage Banners
      </NavLink>
    </>
  );

  const sellerLinks = (
    <>
      <NavLink
        to="/dashboard/seller/add-medicine"
        className={({ isActive }) =>
          `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
        }
      >
        <PlusCircle className="h-4 w-4" /> Add Medicine
      </NavLink>
      <NavLink
        to="/dashboard/seller/manage-medicines"
        className={({ isActive }) =>
          `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
        }
      >
        <List className="h-4 w-4" /> Manage Medicines
      </NavLink>
      <NavLink
        to="/dashboard/seller/payment-history"
        className={({ isActive }) =>
          `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
        }
      >
        <DollarSign className="h-4 w-4" /> Payment History
      </NavLink>
      <NavLink
        to="/dashboard/seller/ask-for-advertisement"
        className={({ isActive }) =>
          `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
        }
      >
        <BarChart2 className="h-4 w-4" /> Ask For Ad
      </NavLink>
    </>
  );

  const userLinks = (
    <>
      <NavLink
        to="/dashboard/user/payment-history"
        className={({ isActive }) =>
          `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
        }
      >
        <DollarSign className="h-4 w-4" /> My Payment History
      </NavLink>
    </>
  );

  const SidebarContent = () => (
    <div className="flex h-full max-h-screen flex-col">
      <div className="flex h-16 shrink-0 items-center border-b px-6">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <img src={logo} alt="Cura Logo" className="h-8 w-8 rounded-full" />
          <span className="text-xl">Cura</span>
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-2">
        <nav className="grid items-start px-4 text-sm">
          {/* --- Main Navigation Links --- */}
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
            }
          >
            <LayoutGrid className="h-4 w-4" /> Dashboard Home
          </NavLink>
          {/* --- THE FIX: Added Update Profile Link Here --- */}
          <NavLink
            to="/dashboard/user-profile"
            className={({ isActive }) =>
              `${baseLinkStyle} ${isActive ? activeLinkStyle : ''}`
            }
          >
            <UserCog className="h-4 w-4" /> Update Profile
          </NavLink>

          <div className={dividerStyle}></div>

          {isRoleLoading ? (
            <div className="flex justify-center p-4">
              <span className="loading loading-md loading-dots text-lime-500"></span>
            </div>
          ) : (
            <>
              {role === 'admin' && (
                <>
                  <div className={headerStyle}>Admin Panel</div>
                  {adminLinks}
                  <div className={dividerStyle}></div>
                </>
              )}
              {(role === 'admin' || role === 'seller') && (
                <>
                  <div className={headerStyle}>Seller View</div>
                  {sellerLinks}
                  <div className={dividerStyle}></div>
                </>
              )}
              {(role === 'admin' || role === 'user') && (
                <>
                  <div className={headerStyle}>User View</div>
                  {userLinks}
                </>
              )}
            </>
          )}
        </nav>
      </div>
    </div>
  );

  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[280px_1fr]">
      <aside className="hidden border-r bg-gray-50/70 lg:block">
        <SidebarContent />
      </aside>
      <div className="flex flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white px-6">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="btn btn-circle btn-ghost lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="w-full flex-1">
            <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
          </div>
          {loading ? (
            <span className="loading loading-spinner text-lime-500"></span>
          ) : user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn avatar btn-circle btn-ghost"
              >
                <div className="w-10 rounded-full ring ring-lime-300 ring-offset-2 ring-offset-base-100">
                  <img
                    alt={user.displayName || 'User'}
                    src={
                      user.photoURL ||
                      `https://ui-avatars.com/api/?name=${user.displayName || 'U'}&background=random`
                    }
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content menu z-[1] mt-3 w-52 rounded-box bg-base-100 p-2 shadow-lg"
              >
                <li className="p-2 text-center font-bold">
                  {user.displayName}
                </li>
                <div className="divider my-1"></div>
                <li>
                  <Link to="/dashboard/user-profile">
                    <UserCog className="mr-2 h-4 w-4" /> Update Profile
                  </Link>
                </li>
                <li
                  onClick={handleLogout}
                  className="rounded-md text-red-600 hover:bg-red-50"
                >
                  <a>
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                  </a>
                </li>
              </ul>
            </div>
          ) : null}
        </header>

        <main className="flex-1 bg-gray-50/50 p-4 sm:p-6 md:p-8">
          <Outlet />
        </main>
      </div>

      {isSidebarOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
          <div
            className="fixed inset-y-0 left-0 z-50 w-[280px] transform bg-white transition-transform duration-300 ease-in-out lg:hidden"
            style={{
              transform: isSidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
            }}
          >
            <div className="relative flex h-full max-h-screen flex-col">
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="btn absolute top-3 right-3 btn-circle btn-ghost"
                aria-label="Close sidebar"
              >
                <X className="h-6 w-6" />
              </button>
              <SidebarContent />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DashBoardLayouts;
