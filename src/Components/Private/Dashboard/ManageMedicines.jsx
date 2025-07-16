import React, { useState } from 'react';
import { Trash2, Edit, Search, ShieldX, PackageSearch } from 'lucide-react';
import Swal from 'sweetalert2';
import useSellerMedicines from '../../../Hooks/Sellers/useSellerMedicine';
import { Link } from 'react-router';

const ManageMedicines = () => {
  const {
    medicines,
    isMedicinesLoading,
    deleteMedicine,
    isDeleting,
    setSearch,
  } = useSellerMedicines();

  const [searchTerm, setSearchTerm] = useState('');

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

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchTerm);
  };

  if (isMedicinesLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-white p-4 shadow-lg sm:p-6 md:p-8">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Manage Your Inventory
          </h2>
          <p className="mt-1 text-gray-500">
            View, edit, or delete your listed medicines.
          </p>
        </div>
        <form onSubmit={handleSearch} className="relative w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search by name, category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-bordered input w-full rounded-full pr-12 focus:border-lime-400 sm:w-64"
          />
          <button
            type="submit"
            className="btn absolute top-0 right-0 btn-circle btn-ghost"
          >
            <Search size={20} />
          </button>
        </form>
      </div>

      {/* Responsive Data Display */}
      {medicines.length > 0 ? (
        <div>
          {/* Desktop Table (hidden on mobile) */}
          <div className="hidden overflow-x-auto rounded-lg border border-gray-200 md:block">
            <table className="table w-full">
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
                {medicines.map((med, index) => (
                  <tr key={med._id} className="hover:bg-gray-50">
                    <th>{index + 1}</th>
                    <td>
                      <div className="avatar">
                        <div className="mask h-12 w-12 mask-squircle">
                          <img src={med.image} alt={med.name} />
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
                    <td className="flex justify-center gap-2 py-4">
                      <Link
                        to={`/dashboard/seller/update-medicine/${med._id}`}
                        className="btn btn-ghost btn-xs"
                      >
                        <Edit size={16} />
                      </Link>
                      <button
                        className="btn text-red-500 btn-ghost btn-xs"
                        onClick={() => handleDelete(med._id, med.name)}
                        disabled={isDeleting}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards (hidden on desktop) */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {medicines.map((med) => (
              <div
                key={med._id}
                className="rounded-lg bg-white p-4 shadow ring-1 ring-gray-200"
              >
                <div className="flex gap-4">
                  <div className="avatar">
                    <div className="w-20 rounded-lg">
                      <img src={med.image} alt={med.name} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-bold">{med.name}</div>
                    <div className="text-sm text-gray-500">{med.company}</div>
                    <div className="mt-1 text-sm text-gray-500">
                      Category: {med.category}
                    </div>
                  </div>
                </div>
                <div className="divider my-2"></div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono text-lg font-semibold text-lime-600">
                      ৳{med.price.toFixed(2)}
                    </div>
                    {med.discount > 0 && (
                      <span className="badge badge-sm badge-secondary">
                        {med.discount}% OFF
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/dashboard/seller/update-medicine/${med._id}`}
                      className="btn btn-square btn-outline btn-sm"
                    >
                      <Edit size={16} />
                    </Link>
                    <button
                      className="btn btn-square text-red-500 btn-outline btn-sm"
                      onClick={() => handleDelete(med._id, med.name)}
                      disabled={isDeleting}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="py-16 text-center">
          <div className="flex flex-col items-center justify-center gap-4">
            {searchTerm ? (
              <>
                <ShieldX size={48} className="text-gray-400" />
                <h3 className="text-xl font-semibold text-gray-700">
                  No Results Found
                </h3>
                <p className="text-gray-500">
                  Your search for "{searchTerm}" did not match any medicines.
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
        </div>
      )}
    </div>
  );
};

export default ManageMedicines;
