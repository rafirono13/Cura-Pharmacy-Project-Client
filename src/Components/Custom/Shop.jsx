import React, { useState, useMemo } from 'react';
import { Search, ShoppingCart, Eye } from 'lucide-react';
import useAllMedicines from '../../Hooks/Public/useAllMedicines';
import { useNavigate } from 'react-router';
import useCart from '../../Hooks/useCart';
import useAuth from '../../Auth/useAuth';

const Shop = () => {
  const { medicines, isMedicinesLoading } = useAllMedicines();
  const [searchTerm, setSearchTerm] = useState('');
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

  const filteredMedicines = useMemo(() => {
    if (!searchTerm) {
      return medicines;
    }
    return medicines.filter(
      (med) =>
        med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.company.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [medicines, searchTerm]);

  if (isMedicinesLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex flex-col items-center justify-between gap-4 rounded-lg bg-white p-6 shadow-md sm:flex-row">
        <h1 className="text-3xl font-bold text-gray-800">Our Pharmacy</h1>
        <div className="relative w-full sm:w-auto">
          <Search
            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search medicines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-bordered input w-full rounded-full pr-4 pl-10 focus:border-lime-400 focus:ring-lime-400 sm:w-72"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredMedicines.map((med) => (
          <div
            key={med._id}
            className="card-compact card rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-xl"
          >
            <figure className="relative">
              <img
                src={med.image}
                alt={med.name}
                className="h-56 w-full object-cover"
              />
              {med.discount > 0 && (
                <div className="absolute top-2 right-2 badge font-bold badge-secondary">
                  {med.discount}% OFF
                </div>
              )}
            </figure>
            <div className="card-body">
              <h2 className="card-title text-lg font-bold">{med.name}</h2>
              <p className="text-sm text-gray-500">{med.company}</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-semibold text-lime-600">
                  ৳{med.price.toFixed(2)}
                </span>
                <span className="text-sm text-gray-400">{med.massUnit}</span>
              </div>
              <div className="mt-4 card-actions justify-end">
                <button className="btn btn-ghost btn-sm">
                  <Eye size={16} /> Details
                </button>
                <button
                  onClick={() => handleAddToCart(med)}
                  disabled={isAddingToCart}
                  className="btn bg-lime-300 text-gray-900 btn-sm btn-primary hover:bg-lime-400"
                >
                  <ShoppingCart size={16} />
                  {isAddingToCart ? ' Adding...' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
