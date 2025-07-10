import React, { useState, useMemo } from 'react';
import { Trash2, Edit, Search, ShieldX, PackageSearch } from 'lucide-react';
import Swal from 'sweetalert2';
import useSellerMedicines from '../../../Hooks/Sellers/useSellerMedicine';

const ManageMedicines = () => {
  // --- Hooks ---
  const { medicines, isMedicinesLoading, deleteMedicine, isDeleting } =
    useSellerMedicines();
  const [searchTerm, setSearchTerm] = useState('');

  // --- Event Handlers ---
  const handleDelete = (id, name) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete "${name}". You won't be able to revert this!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) {
        deleteMedicine(id);
      }
    });
  };

  // --- Memoized Filtering ---
  const filteredMedicines = useMemo(() => {
    if (!searchTerm) {
      return medicines;
    }
    return medicines.filter(
      (med) =>
        med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.company.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [medicines, searchTerm]);

  // --- Render Logic ---
  if (isMedicinesLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-white p-4 shadow-lg sm:p-6 md:p-8">
      {/* --- Header and Search --- */}
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Manage Your Inventory
          </h2>
          <p className="mt-1 text-gray-500">
            View, edit, or delete your listed medicines.
          </p>
        </div>
        <div className="relative w-full sm:w-auto">
          <Search
            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search by name, category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-bordered input w-full rounded-full pr-4 pl-10 focus:border-lime-400 focus:ring-lime-400 sm:w-64"
          />
        </div>
      </div>

      {/* --- Medicines Table --- */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="table w-full">
          {/* Head */}
          <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Medicine Name</th>
              <th>Category</th>
              <th className="text-right">Price</th>
              <th className="text-center">Discount</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMedicines.length > 0 ? (
              filteredMedicines.map((med, index) => (
                <tr key={med._id} className="hover:bg-gray-50">
                  <th>{index + 1}</th>
                  <td>
                    <div className="avatar">
                      <div className="mask h-12 w-12 mask-squircle">
                        <img
                          src={med.image}
                          alt={med.name}
                          onError={(e) => {
                            e.currentTarget.src =
                              'https://placehold.co/48x48/E9EDC9/333333?text=Img';
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="font-bold">{med.name}</div>
                    <div className="text-sm opacity-60">{med.company}</div>
                  </td>
                  <td>{med.category}</td>
                  <td className="text-right font-mono">
                    ৳{med.price.toFixed(2)}
                  </td>
                  <td className="text-center">
                    {med.discount > 0 ? (
                      <span className="badge badge-outline badge-secondary">
                        {med.discount}%
                      </span>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <th className="flex justify-center gap-2">
                    <button
                      className="btn btn-ghost btn-xs"
                      onClick={() => alert('Edit functionality coming soon!')}
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      className="btn text-red-500 btn-ghost btn-xs"
                      onClick={() => handleDelete(med._id, med.name)}
                      disabled={isDeleting}
                    >
                      <Trash2 size={16} />
                    </button>
                  </th>
                </tr>
              ))
            ) : (
              // --- Empty State ---
              <tr>
                <td colSpan="7" className="py-16 text-center">
                  <div className="flex flex-col items-center justify-center gap-4">
                    {searchTerm ? (
                      <>
                        <ShieldX size={48} className="text-gray-400" />
                        <h3 className="text-xl font-semibold text-gray-700">
                          No Results Found
                        </h3>
                        <p className="text-gray-500">
                          Your search for "{searchTerm}" did not match any
                          medicines.
                        </p>
                      </>
                    ) : (
                      <>
                        <PackageSearch size={48} className="text-gray-400" />
                        <h3 className="text-xl font-semibold text-gray-700">
                          No Medicines Yet
                        </h3>
                        <p className="text-gray-500">
                          You haven't added any medicines to your inventory.
                        </p>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageMedicines;
