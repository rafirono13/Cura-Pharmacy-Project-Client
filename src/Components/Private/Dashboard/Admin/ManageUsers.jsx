import React from 'react';
import { Shield, User, Briefcase, MoreVertical } from 'lucide-react';
import useManageUsers from '../../../../Hooks/Admin/useManageUsers';
import useAuth from '../../../../Auth/useAuth';

const ManageUsers = () => {
  const { users, isUsersLoading, updateUserRole, isUpdatingRole } =
    useManageUsers();
  const { user: currentUser, loading: authLoading } = useAuth();

  const handleRoleChange = (targetUser, newRole) => {
    if (isUpdatingRole) return;
    updateUserRole({ userId: targetUser._id, newRole });
  };

  const roleStyles = {
    admin: 'bg-red-100 text-red-700',
    seller: 'bg-blue-100 text-blue-700',
    user: 'bg-gray-100 text-gray-700',
  };

  const roleIcons = {
    admin: <Shield size={14} />,
    seller: <Briefcase size={14} />,
    user: <User size={14} />,
  };

  if (isUsersLoading || authLoading) {
    return (
      <div className="flex justify-center p-10">
        <span className="loading loading-lg loading-dots text-lime-500" />
      </div>
    );
  }

  /* ----------  MOBILE CARD LIST  ---------- */
  const MobileCard = ({ user }) => (
    <div className="rounded-xl border p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="mask h-10 w-10 mask-squircle">
              <img src={user.photoURL} alt={user.username} />
            </div>
          </div>
          <div>
            <div className="font-bold text-gray-800">{user.username}</div>
            <div className="text-sm text-gray-500">{user.email}</div>
          </div>
        </div>

        {currentUser?.uid === user.uid ? (
          <span className="badge badge-outline text-xs badge-success">You</span>
        ) : (
          <div className="dropdown dropdown-end">
            <button tabIndex={0} className="btn btn-square btn-ghost btn-xs">
              <MoreVertical size={16} />
            </button>
            <ul
              tabIndex={0}
              className="dropdown-content menu z-[1] w-36 rounded-box bg-base-100 p-2 shadow"
            >
              {user.role !== 'admin' && (
                <li>
                  <a onClick={() => handleRoleChange(user, 'admin')}>
                    Make Admin
                  </a>
                </li>
              )}
              {user.role !== 'seller' && (
                <li>
                  <a onClick={() => handleRoleChange(user, 'seller')}>
                    Make Seller
                  </a>
                </li>
              )}
              {user.role !== 'user' && (
                <li>
                  <a onClick={() => handleRoleChange(user, 'user')}>
                    Make User
                  </a>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-3 flex justify-start">
        <span
          className={`badge gap-1 badge-md ${roleStyles[user.role]} capitalize`}
        >
          {roleIcons[user.role]}
          {user.role}
        </span>
      </div>
    </div>
  );

  /* ----------  DESKTOP TABLE  ---------- */
  const DesktopTable = () => (
    <div className="overflow-x-auto rounded-lg border">
      <table className="table w-full">
        <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
          <tr>
            <th>User</th>
            <th>Email</th>
            <th className="text-center">Current Role</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="hover:bg-gray-50">
              <td>
                <div className="flex items-center gap-3">
                  <div className="avatar">
                    <div className="mask h-12 w-12 mask-squircle">
                      <img src={user.photoURL} alt={user.username} />
                    </div>
                  </div>
                  <div className="font-bold">{user.username}</div>
                </div>
              </td>
              <td>{user.email}</td>
              <td className="text-center">
                <span
                  className={`badge gap-2 badge-lg ${roleStyles[user.role]}`}
                >
                  {roleIcons[user.role]}
                  {user.role}
                </span>
              </td>
              <td className="text-center">
                {currentUser?.uid === user.uid ? (
                  <span className="badge badge-outline badge-success">You</span>
                ) : (
                  <div className="dropdown dropdown-left">
                    <button tabIndex={0} className="btn btn-ghost btn-sm">
                      <MoreVertical size={16} />
                    </button>
                    <ul
                      tabIndex={0}
                      className="dropdown-content menu z-[1] w-40 rounded-box bg-base-100 p-2 shadow"
                    >
                      {user.role !== 'admin' && (
                        <li>
                          <a onClick={() => handleRoleChange(user, 'admin')}>
                            Make Admin
                          </a>
                        </li>
                      )}
                      {user.role !== 'seller' && (
                        <li>
                          <a onClick={() => handleRoleChange(user, 'seller')}>
                            Make Seller
                          </a>
                        </li>
                      )}
                      {user.role !== 'user' && (
                        <li>
                          <a onClick={() => handleRoleChange(user, 'user')}>
                            Make User
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="w-full rounded-2xl bg-white p-4 shadow-lg sm:p-6 md:p-8">
      <h2 className="text-3xl font-bold text-gray-800">Manage Users</h2>
      <p className="mt-1 mb-6 text-gray-500">
        Promote, demote, or view users on the platform.
      </p>

      {/* Mobile: card grid */}
      <div className="block space-y-4 md:hidden">
        {users.map((user) => (
          <MobileCard key={user._id} user={user} />
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden md:block">
        <DesktopTable />
      </div>
    </div>
  );
};

export default ManageUsers;
