import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Trash2,
  Edit,
  Search,
  ShieldX,
  PackageSearch,
  UserCheck,
} from 'lucide-react';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../../Hooks/useAxiosSecure';
import { Link } from 'react-router';

const ManageAllMedicines = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');

  // 1. Fetch ALL medicines
  const { data: allMedicines = [], isLoading } = useQuery({
    queryKey: ['allMedicinesForAdmin'],
    queryFn: async () => {
      const { data } = await axiosSecure.get('/medicines');
      return data;
    },
  });

  // 2. Delete mutation
  const { mutate: deleteMedicine } = useMutation({
    mutationFn: async (id) => {
      return axiosSecure.delete(`/medicines/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['allMedicinesForAdmin']);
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
      if (result.isConfirmed) {
        deleteMedicine(id);
      }
    });
  };

  // 3. Search logic
  const filteredMedicines = useMemo(() => {
    if (!searchTerm) return allMedicines;
    return allMedicines.filter(
      (med) =>
        med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.sellerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.category.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [allMedicines, searchTerm]);

  if (isLoading) {
    return (
      <div className="flex justify-center p-10">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-white p-4 shadow-lg sm:p-6 md:p-8">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Platform Inventory
          </h2>
          <p className="mt-1 text-gray-500">
            Moderate all medicines listed by sellers.
          </p>
        </div>
        <div className="relative w-full sm:w-auto">
          <Search
            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search by name, seller email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-bordered input w-full rounded-full pr-4 pl-10 focus:border-lime-400 sm:w-72"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="table w-full">
          <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
            <tr>
              <th>Medicine</th>
              <th>Category</th>
              {/* ✅ New Column for Seller Info */}
              <th>Seller Info</th>
              <th className="text-right">Price</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMedicines.length > 0 ? (
              filteredMedicines.map((med) => (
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
                  {/* ✅ Seller Info Data */}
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
                    <div className="tooltip" data-tip="Edit Medicine">
                      <Link
                        to={`/dashboard/seller/update-medicine/${med._id}`}
                        className="btn btn-ghost btn-xs"
                      >
                        <Edit size={16} />
                      </Link>
                    </div>
                    <div className="tooltip" data-tip="Delete Medicine">
                      <button
                        onClick={() => handleDelete(med._id, med.name)}
                        className="btn text-red-500 btn-ghost btn-xs"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-16 text-center">
                  {/* ... (No Results/Empty state) */}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageAllMedicines;
