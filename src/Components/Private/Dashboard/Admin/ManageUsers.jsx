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

  // THE FIX (2/2): Wait for BOTH the user list and the auth check to finish.
  if (isUsersLoading || authLoading) {
    return (
      <div className="flex justify-center p-10">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-white p-4 shadow-lg sm:p-6 md:p-8">
      <h2 className="text-3xl font-bold text-gray-800">Manage Users</h2>
      <p className="mt-1 mb-6 text-gray-500">
        Promote, demote, or view users on the platform.
      </p>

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
                    <div>
                      <div className="font-bold">{user.username}</div>
                    </div>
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
                  {/* Using optional chaining as a final safeguard */}
                  {currentUser?.uid === user.uid ? (
                    <span className="badge badge-outline badge-success">
                      You
                    </span>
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
    </div>
  );
};

export default ManageUsers;
