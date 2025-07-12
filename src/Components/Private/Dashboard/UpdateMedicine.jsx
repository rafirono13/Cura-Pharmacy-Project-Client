import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import useSellerMedicines from '../../../Hooks/Sellers/useSellerMedicine';
import { Edit, Loader2 } from 'lucide-react';
import Swal from 'sweetalert2';

// --- Configuration (Expanded & Shared List) ---
const categories = [
  'Tablet',
  'Capsule',
  'Syrup',
  'Injection',
  'Cream',
  'Ointment',
  'Gel',
  'Drops',
  'Inhaler',
  'Suppository',
  'Powder',
  'Lotion',
  'Other',
];

const UpdateMedicine = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const { updateMedicine, isUpdating } = useSellerMedicines();

  const [isInitiallyCustom, setIsInitiallyCustom] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  const watchedCategory = watch('category');

  const handlePriceBlur = (event) => {
    const value = event.target.value;
    if (value && !isNaN(value)) {
      const formattedPrice = parseFloat(value).toFixed(2);
      setValue('price', formattedPrice, { shouldValidate: true });
    }
  };

  const { data: medicineData, isLoading: isMedicineLoading } = useQuery({
    queryKey: ['medicine', id],
    queryFn: async () => {
      const { data } = await axiosSecure.get(`/medicines/${id}`);
      return data;
    },
    enabled: !!id,
  });

  useEffect(() => {
    if (medicineData) {
      const isStandardCategory = categories.includes(medicineData.category);

      const formattedData = {
        ...medicineData,
        price: medicineData.price
          ? parseFloat(medicineData.price).toFixed(2)
          : '',
      };

      if (isStandardCategory) {
        reset(formattedData);
        setIsInitiallyCustom(false);
      } else {
        reset({
          ...formattedData,
          category: 'Other',
          customCategory: medicineData.category,
        });
        setIsInitiallyCustom(true);
      }
    }
  }, [medicineData, reset]);

  const handleUpdateMedicine = async (data) => {
    const finalCategory =
      data.category === 'Other' ? data.customCategory : data.category;

    const updatedData = {
      name: data.name,
      genericName: data.genericName,
      shortDescription: data.shortDescription,
      category: finalCategory,
      company: data.company,
      massUnit: data.massUnit,
      price: parseFloat(data.price),
      discount: parseInt(data.discount, 10) || 0,
    };

    try {
      await updateMedicine({ id, updatedData });
      navigate('/dashboard/seller/manage-medicines');
    } catch (error) {
      console.error('Update failed:', error);
      Swal.fire({
        title: 'Update Failed',
        text: 'Could not update the medicine. Please try again.',
        icon: 'error',
      });
    }
  };

  if (isMedicineLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-white p-8 shadow-lg">
      <h2 className="mb-2 text-3xl font-bold text-gray-800">
        Update Medicine Details
      </h2>
      <p className="mb-8 text-gray-600">
        Modify the details for{' '}
        <span className="font-semibold text-lime-700">
          {medicineData?.name}
        </span>
        .
      </p>

      <form onSubmit={handleSubmit(handleUpdateMedicine)} className="space-y-6">
        <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
          {/* Item Name */}
          <div className="form-control">
            <label className="label font-medium text-gray-700">Item Name</label>
            <input
              type="text"
              className="input-bordered input w-full"
              {...register('name', { required: 'Item name is required' })}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>
          {/* Generic Name */}
          <div className="form-control">
            <label className="label font-medium text-gray-700">
              Generic Name
            </label>
            <input
              type="text"
              className="input-bordered input w-full"
              {...register('genericName', {
                required: 'Generic name is required',
              })}
            />
            {errors.genericName && (
              <p className="mt-1 text-sm text-red-500">
                {errors.genericName.message}
              </p>
            )}
          </div>
          {/* Category */}
          <div className="form-control">
            <label className="label font-medium text-gray-700">Category</label>
            <select
              className="select-bordered select w-full"
              {...register('category', { required: 'Category is required' })}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-sm text-red-500">
                {errors.category.message}
              </p>
            )}
          </div>

          {(watchedCategory === 'Other' || isInitiallyCustom) && (
            <div className="form-control">
              <label className="label font-medium text-gray-700">
                Please Specify Category
              </label>
              <input
                type="text"
                className="input-bordered input w-full"
                {...register('customCategory', {
                  required:
                    'Custom category is required when "Other" is selected',
                })}
              />
              {errors.customCategory && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.customCategory.message}
                </p>
              )}
            </div>
          )}

          {/* Company */}
          <div className="form-control">
            <label className="label font-medium text-gray-700">Company</label>
            <input
              type="text"
              className="input-bordered input w-full"
              {...register('company', { required: 'Company is required' })}
            />
            {errors.company && (
              <p className="mt-1 text-sm text-red-500">
                {errors.company.message}
              </p>
            )}
          </div>
          {/* Mass Unit */}
          <div className="form-control">
            <label className="label font-medium text-gray-700">
              Mass Unit (e.g., 500mg)
            </label>
            <input
              type="text"
              className="input-bordered input w-full"
              {...register('massUnit', { required: 'Mass unit is required' })}
            />
            {errors.massUnit && (
              <p className="mt-1 text-sm text-red-500">
                {errors.massUnit.message}
              </p>
            )}
          </div>
          {/* Per Unit Price */}
          <div className="form-control">
            <label className="label font-medium text-gray-700">
              Price per Unit (BDT)
            </label>
            <input
              type="number"
              step="0.01"
              className="input-bordered input w-full"
              {...register('price', {
                required: 'Price is required',
                valueAsNumber: true,
              })}
              onBlur={handlePriceBlur}
            />
            {errors.price && (
              <p className="mt-1 text-sm text-red-500">
                {errors.price.message}
              </p>
            )}
          </div>
          {/* Discount Percentage */}
          <div className="form-control md:col-span-2">
            <label className="label font-medium text-gray-700">
              Discount (%)
            </label>
            <input
              type="number"
              placeholder="0"
              className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
              {...register('discount', {
                valueAsNumber: true,
                min: { value: 0, message: 'Discount cannot be negative.' },
                max: { value: 100, message: 'Discount cannot exceed 100.' },
              })}
            />
            {errors.discount && (
              <p className="mt-1 text-sm text-red-500">
                {errors.discount.message}
              </p>
            )}
          </div>
        </div>
        {/* Short Description */}
        <div className="form-control">
          <label className="label font-medium text-gray-700">
            Short Description
          </label>
          <textarea
            className="textarea-bordered textarea h-24 w-full"
            {...register('shortDescription', {
              required: 'Description is required',
            })}
          ></textarea>
          {errors.shortDescription && (
            <p className="mt-1 text-sm text-red-500">
              {errors.shortDescription.message}
            </p>
          )}
        </div>
        {/* Submit Button */}
        <div className="form-control pt-4">
          <button
            type="submit"
            disabled={isUpdating}
            className="btn btn-block transform rounded-lg border-none bg-lime-300 text-lg font-bold text-gray-900 transition-all hover:scale-105 hover:bg-[#E9EDC9] disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            {isUpdating ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <Edit className="h-6 w-6" />
            )}
            {isUpdating ? 'Updating...' : 'Update Medicine'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateMedicine;
