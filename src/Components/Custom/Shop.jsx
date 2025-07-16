import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Eye,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import useCart from '../../Hooks/useCart';
import useAuth from '../../Auth/useAuth';
import useShop from '../../Hooks/useShop';

const Shop = () => {
  const {
    shopData,
    isShopLoading,
    search,
    setSearch,
    sort,
    setSort,
    page,
    setPage,
  } = useShop();

  const { medicines = [], totalPages = 1 } = shopData || {};

  const [searchTerm, setSearchTerm] = useState(search);
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  const { user } = useAuth();
  const navigate = useNavigate();
  const { addToCart, isAddingToCart } = useCart();

  const handleAddToCart = (medicine) => {
    if (!user) {
      navigate('/auth/login');
      return;
    }
    // Ensure we pass a clean object, not one with event handlers etc.
    const itemToAdd = {
      _id: medicine._id,
      name: medicine.name,
      price: medicine.price,
      image: medicine.image,
    };
    addToCart(itemToAdd);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchTerm);
    setPage(1); // Reset to first page on new search
  };

  const openModal = (medicine) => {
    setSelectedMedicine(medicine);
    document.getElementById('medicine_modal').showModal();
  };

  const renderContent = () => {
    if (isShopLoading) {
      return (
        <div className="flex h-96 items-center justify-center">
          <span className="loading loading-lg loading-dots text-lime-500"></span>
        </div>
      );
    }

    if (medicines.length === 0) {
      return (
        <div className="py-16 text-center">
          <h3 className="text-xl font-semibold">No Medicines Found</h3>
          <p className="text-gray-500">Try adjusting your search or filters.</p>
        </div>
      );
    }

    return (
      <>
        {/* --- Desktop View: Table (Hidden on smaller screens) --- */}
        <div className="hidden overflow-x-auto rounded-2xl bg-white shadow-lg md:block">
          <table className="table w-full">
            <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
              <tr>
                <th>#</th>
                <th>Medicine Name</th>
                <th>Category</th>
                <th>Company</th>
                <th className="text-right">Price</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {medicines.map((med, index) => (
                <tr key={med._id} className="hover:bg-gray-50">
                  <th>{index + 1 + (page - 1) * 10}</th>
                  <td>{med.name}</td>
                  <td>{med.category}</td>
                  <td>{med.company}</td>
                  <td className="text-right font-mono">
                    ৳{med.price.toFixed(2)}
                  </td>
                  <td className="text-center">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => openModal(med)}
                        className="btn btn-ghost btn-sm"
                      >
                        <Eye size={16} /> Details
                      </button>
                      <button
                        onClick={() => handleAddToCart(med)}
                        disabled={isAddingToCart}
                        className="btn bg-lime-300 text-gray-900 btn-sm hover:bg-lime-400"
                      >
                        <ShoppingCart size={16} /> Select
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* --- Mobile View: Cards (Visible only on smaller screens) --- */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
          {medicines.map((med) => (
            <div
              key={med._id}
              className="card-compact card overflow-hidden rounded-2xl border bg-base-100 shadow-md"
            >
              <figure className="h-40 bg-gray-100">
                <img
                  src={med.image}
                  alt={med.name}
                  className="h-full w-full object-contain p-2"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title text-base">{med.name}</h2>
                <p className="text-sm text-gray-500">{med.company}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-lg font-bold text-lime-600">
                    ৳{med.price.toFixed(2)}
                  </span>
                  <div className="badge badge-outline text-xs">
                    {med.category}
                  </div>
                </div>
                <div className="mt-4 card-actions justify-end">
                  <button
                    onClick={() => openModal(med)}
                    className="btn btn-ghost btn-sm"
                  >
                    <Eye size={16} /> Details
                  </button>
                  <button
                    onClick={() => handleAddToCart(med)}
                    disabled={isAddingToCart}
                    className="btn bg-lime-300 text-gray-900 btn-sm hover:bg-lime-400"
                  >
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* --- Controls: Search and Sort --- */}
      <div className="mb-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-lg md:flex-row md:p-6">
        <h1 className="text-2xl font-bold text-gray-800 md:text-3xl">
          Our Pharmacy
        </h1>
        <div className="flex w-full flex-col gap-4 sm:flex-row md:w-auto">
          <form onSubmit={handleSearch} className="relative w-full flex-grow">
            <input
              type="text"
              placeholder="Search medicines..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-bordered input w-full rounded-full pr-12"
            />
            <button
              type="submit"
              className="btn absolute top-0 right-0 btn-circle btn-ghost"
            >
              <Search size={20} />
            </button>
          </form>
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="select-bordered select w-full rounded-full sm:w-48"
          >
            <option value="">Sort by Price</option>
            <option value="asc">Low to High</option>
            <option value="desc">High to Low</option>
          </select>
        </div>
      </div>

      {/* --- Main Content: Table or Cards --- */}
      {renderContent()}

      {/* --- Pagination --- */}
      {totalPages > 1 && (
        <div className="mt-8 flex justify-center">
          <div className="join">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className="btn join-item"
            >
              <ChevronLeft size={16} />
            </button>
            {[...Array(totalPages).keys()].map((number) => (
              <button
                key={number + 1}
                onClick={() => setPage(number + 1)}
                className={`btn join-item ${
                  page === number + 1 ? 'btn-active bg-lime-400' : ''
                }`}
              >
                {number + 1}
              </button>
            ))}
            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={page === totalPages}
              className="btn join-item"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* --- Details Modal (Unchanged) --- */}
      <dialog id="medicine_modal" className="modal">
        <div className="modal-box w-11/12 max-w-2xl">
          <form method="dialog">
            <button className="btn absolute top-2 right-2 btn-circle btn-ghost btn-sm">
              ✕
            </button>
          </form>
          {selectedMedicine && (
            <>
              <figure className="h-64 w-full rounded-lg bg-gray-100">
                <img
                  src={selectedMedicine.image}
                  alt={selectedMedicine.name}
                  className="h-full w-full rounded-lg object-contain"
                />
              </figure>
              <h3 className="mt-4 text-2xl font-bold">
                {selectedMedicine.name}
              </h3>
              <p className="mt-2 badge badge-info">
                {selectedMedicine.category}
              </p>
              <p className="mt-2 text-sm text-gray-500">
                {selectedMedicine.company}
              </p>
              <p className="mt-4 text-gray-700">
                {selectedMedicine.shortDescription}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-2xl font-bold text-lime-600">
                  ৳{selectedMedicine.price.toFixed(2)}
                </span>
                <span className="badge badge-outline">
                  {selectedMedicine.massUnit}
                </span>
              </div>
            </>
          )}
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </div>
  );
};

export default Shop;
