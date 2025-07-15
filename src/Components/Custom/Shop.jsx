import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Eye,
  ChevronDown,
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

  const { medicines = [], totalPages = 1 } = shopData;

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  const { user } = useAuth();
  const navigate = useNavigate();
  const { addToCart, isAddingToCart } = useCart();

  const handleAddToCart = (medicine) => {
    if (!user) {
      navigate('/auth/login');
      return;
    }
    addToCart(medicine);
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

  return (
    <div className="container mx-auto px-4 py-8">
      {/* --- Controls: Search and Sort --- */}
      <div className="mb-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-white p-6 shadow-lg md:flex-row">
        <h1 className="text-3xl font-bold text-gray-800">Our Pharmacy</h1>
        <div className="flex w-full flex-col gap-4 md:w-auto md:flex-row">
          <form onSubmit={handleSearch} className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search by name, company..."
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
            className="select-bordered select w-full rounded-full md:w-48"
          >
            <option value="">Sort by Price</option>
            <option value="asc">Low to High</option>
            <option value="desc">High to Low</option>
          </select>
        </div>
      </div>

      {/* --- Medicine Table --- */}
      <div className="overflow-x-auto rounded-2xl bg-white shadow-lg">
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
            {isShopLoading ? (
              <tr>
                <td colSpan="6" className="py-16 text-center">
                  <span className="loading loading-lg loading-dots text-lime-500"></span>
                </td>
              </tr>
            ) : medicines.length > 0 ? (
              medicines.map((med, index) => (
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
              ))
            ) : (
              <tr>
                <td colSpan="6" className="py-16 text-center">
                  <h3 className="text-xl font-semibold">No Medicines Found</h3>
                  <p className="text-gray-500">
                    Try adjusting your search or filters.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* --- Pagination --- */}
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
              className={`btn join-item ${page === number + 1 ? 'btn-active' : ''}`}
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

      {/* --- Details Modal --- */}
      <dialog id="medicine_modal" className="modal">
        <div className="modal-box w-11/12 max-w-2xl">
          {selectedMedicine && (
            <>
              <img
                src={selectedMedicine.image}
                alt={selectedMedicine.name}
                className="h-64 w-full rounded-lg object-cover"
              />
              <h3 className="mt-4 text-2xl font-bold">
                {selectedMedicine.name}
              </h3>
              <p className="text-sm text-gray-500">
                {selectedMedicine.genericName}
              </p>
              <p className="mt-2 badge badge-info">
                {selectedMedicine.category}
              </p>
              <p className="mt-2 font-semibold">{selectedMedicine.company}</p>
              <p className="mt-4">{selectedMedicine.shortDescription}</p>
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
          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default Shop;
