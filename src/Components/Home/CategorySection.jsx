import React, { useMemo } from 'react';
import { Link } from 'react-router';
import {
  FaTablets,
  FaSyringe,
  FaCapsules,
  FaSprayCan,
  FaStethoscope,
  FaPlusSquare,
} from 'react-icons/fa';
import useManageCategories from '../../Hooks/Admin/useManageCategories';
import useAllMedicines from '../../Hooks/Public/useAllMedicines';

// Helper to get an icon for a category using react-icons
const getCategoryIcon = (categoryName) => {
  const icons = {
    Tablet: <FaTablets size={32} className="text-blue-500" />,
    Capsule: <FaCapsules size={32} className="text-green-500" />,
    Syrup: <FaStethoscope size={32} className="text-red-500" />,
    Injection: <FaSyringe size={32} className="text-purple-500" />,
    Spray: <FaSprayCan size={32} className="text-indigo-500" />,
    default: <FaPlusSquare size={32} className="text-lime-500" />,
  };
  return icons[categoryName] || icons.default;
};

const CategorySection = () => {
  const { categories, isLoading: areCategoriesLoading } = useManageCategories();
  const { medicines, isMedicinesLoading } = useAllMedicines();

  // Memoize the calculation to avoid re-computing on every render
  const categoriesWithCounts = useMemo(() => {
    if (!medicines.medicines || !categories) return [];

    const counts = medicines.medicines.reduce((acc, med) => {
      acc[med.category] = (acc[med.category] || 0) + 1;
      return acc;
    }, {});

    return categories.map((cat) => ({
      ...cat,
      count: counts[cat.name] || 0,
    }));
  }, [categories, medicines]);

  if (areCategoriesLoading || isMedicinesLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-36 w-full animate-pulse rounded-2xl bg-gray-200"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-lime-50/50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Shop by Category
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Find the health solutions you need from our wide range of
            categories.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {categoriesWithCounts.map((category) => (
            <Link
              key={category._id}
              to={`/shop?category=${category.name}`}
              className="group transform-gpu rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:ring-2 hover:ring-lime-400"
            >
              <div className="flex justify-center">
                {getCategoryIcon(category.name)}
              </div>
              <h3 className="mt-4 font-bold text-gray-800">{category.name}</h3>
              <p className="mt-1 text-sm text-gray-500">
                {category.count} Products
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
