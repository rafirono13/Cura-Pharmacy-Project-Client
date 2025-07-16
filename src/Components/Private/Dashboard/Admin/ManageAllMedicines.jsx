import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router';
import {
  Trash2,
  Edit,
  Search,
  UserCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../../Hooks/useAxiosSecure';
import useManageAllMedicines from '../../../../Hooks/Admin/useManageAllMedicines';

const ManageAllMedicines = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { medicinesData, isLoading, setSearch, page, setPage } =
    useManageAllMedicines();
  const { medicines = [], totalPages = 1 } = medicinesData;
  const [searchTerm, setSearchTerm] = useState('');

  const { mutate: deleteMedicine } = useMutation({
    mutationFn: (id) => axiosSecure.delete(`/medicines/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['all-medicines-admin']);
      Swal.fire('Deleted!', 'The medicine has been removed.', 'success');
    },
    onError: () => {
      Swal.fire('Error!', 'Could not delete the medicine.', 'error');
    },
  });

  const handleDelete = (id, name) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete "${name}". This is permanent!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) deleteMedicine(id);
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchTerm);
    setPage(1);
  };

  /* ----------  MOBILE CARD  ---------- */
  const MobileCard = ({ med }) => (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <div className="avatar shrink-0">
          <div className="mask h-14 w-14 mask-squircle">
            <img src={med.image} alt={med.name} />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-bold text-gray-800">{med.name}</div>
          <div className="text-sm text-gray-500">{med.company}</div>
          <div className="mt-1 text-sm text-gray-600">{med.category}</div>
          <div className="mt-1 flex items-center gap-1 text-sm">
            <UserCheck size={14} className="text-gray-400" />
            <span className="font-medium">{med.sellerName || 'N/A'}</span>
          </div>
          <div className="mt-1 text-sm text-gray-500">{med.sellerEmail}</div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="font-mono text-lg font-semibold">
          ৳{med.price.toFixed(2)}
        </span>
        <button
          onClick={() => handleDelete(med._id, med.name)}
          className="btn text-red-500 btn-ghost btn-xs"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );

  /* ----------  DESKTOP TABLE  ---------- */
  const DesktopTable = () => (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="table w-full">
        <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
          <tr>
            <th>Medicine</th>
            <th>Category</th>
            <th>Seller Info</th>
            <th className="text-right">Price</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan="5" className="py-16 text-center">
                <span className="loading loading-lg loading-dots text-lime-500" />
              </td>
            </tr>
          ) : medicines.length > 0 ? (
            medicines.map((med) => (
              <tr key={med._id} className="hover:bg-gray-50">
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask h-12 w-12 mask-squircle">
                        <img src={med.image} alt={med.name} />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{med.name}</div>
                      <div className="text-sm opacity-60">{med.company}</div>
                    </div>
                  </div>
                </td>
                <td>{med.category}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <UserCheck size={16} className="text-gray-400" />
                    <div>
                      <div className="font-medium">
                        {med.sellerName || 'N/A'}
                      </div>
                      <div className="text-xs text-gray-500">
                        {med.sellerEmail}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="text-right font-mono">
                  ৳{med.price.toFixed(2)}
                </td>
                <td className="text-center">
                  <button
                    onClick={() => handleDelete(med._id, med.name)}
                    className="btn text-red-500 btn-ghost btn-xs"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="py-16 text-center">
                <h3 className="text-xl font-semibold">No Medicines Found</h3>
                <p className="text-gray-500">
                  Try adjusting your search filters.
                </p>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="w-full rounded-2xl bg-white p-4 shadow-lg sm:p-6 md:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Platform Inventory
          </h2>
          <p className="mt-1 text-gray-500">
            Moderate all medicines listed by sellers.
          </p>
        </div>
        <form onSubmit={handleSearch} className="relative w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-bordered input w-full rounded-full pr-12 focus:border-lime-400 sm:w-72"
          />
          <button
            type="submit"
            className="btn absolute top-0 right-0 btn-circle btn-ghost"
          >
            <Search size={20} />
          </button>
        </form>
      </div>

      {/* Mobile cards */}
      <div className="block space-y-4 md:hidden">
        {isLoading ? (
          <div className="py-16 text-center">
            <span className="loading loading-lg loading-dots text-lime-500" />
          </div>
        ) : medicines.length > 0 ? (
          medicines.map((med) => <MobileCard key={med._id} med={med} />)
        ) : (
          <div className="py-16 text-center">
            <h3 className="text-xl font-semibold">No Medicines Found</h3>
            <p className="text-gray-500">Try adjusting your search filters.</p>
          </div>
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block">
        <DesktopTable />
      </div>

      {/* Pagination */}
      <div className="mt-8 flex justify-center">
        <div className="join">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="btn join-item"
          >
            <ChevronLeft size={16} />
          </button>
          {[...Array(totalPages).keys()].map((n) => (
            <button
              key={n + 1}
              onClick={() => setPage(n + 1)}
              className={`btn join-item ${page === n + 1 ? 'btn-active' : ''}`}
            >
              {n + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages || totalPages === 0}
            className="btn join-item"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManageAllMedicines;
