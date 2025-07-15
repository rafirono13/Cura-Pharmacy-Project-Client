import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { PlusCircle, UploadCloud, Link as LinkIcon } from 'lucide-react';
import axios from 'axios';
import Swal from 'sweetalert2';
import useAuth from '../../../Auth/useAuth';
import useAddMedicine from '../../../Hooks/Sellers/useAddMedicine';

// --- Configuration (Expanded List) ---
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
  'Patch',
  'Spray',
  'PainKillers',
  'Lotion',
  'Other',
];
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`;

// --- Component ---
const AddMedicine = () => {
  const [imageInputType, setImageInputType] = useState('file');
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  const watchedCategory = watch('category');

  const { addMedicine, isAddingMedicine } = useAddMedicine();
  const { user } = useAuth();

  const handlePriceBlur = (event) => {
    const value = event.target.value;
    if (value && !isNaN(value)) {
      const formattedPrice = parseFloat(value).toFixed(2);
      setValue('price', formattedPrice, { shouldValidate: true });
    }
  };

  const handleAddMedicine = async (data) => {
    let imageUrl = '';

    try {
      if (imageInputType === 'file') {
        if (!data.imageFile || data.imageFile.length === 0) {
          throw new Error('Please select an image file to upload.');
        }
        const formData = new FormData();
        formData.append('image', data.imageFile[0]);
        const res = await axios.post(image_hosting_api, formData);

        if (res.data.success) {
          imageUrl = res.data.data.display_url;
        } else {
          throw new Error('Image hosting service responded with an error.');
        }
      } else {
        if (!data.imageUrl) {
          throw new Error('Please provide a valid image URL.');
        }
        imageUrl = data.imageUrl;
      }

      const finalCategory =
        data.category === 'Other' ? data.customCategory : data.category;

      const formattedMassUnit = data.massUnit.replace(/\s+/g, ' ').trim();

      const medicineData = {
        name: data.name,
        genericName: data.genericName,
        shortDescription: data.shortDescription,
        image: imageUrl,
        category: finalCategory,
        company: data.company,
        massUnit: formattedMassUnit,
        price: parseFloat(data.price),
        discount: parseInt(data.discount, 10) || 0,
        sellerEmail: user?.email,
        sellerName: user?.displayName,
      };

      await addMedicine(medicineData);
      reset();

      navigate('/dashboard/seller/manage-medicines');
    } catch (error) {
      console.error('Failed to add medicine:', error);
    }
  };

  return (
    <div className="w-full rounded-2xl bg-white p-8 shadow-lg">
      <h2 className="mb-2 text-3xl font-bold text-gray-800">
        Add a New Medicine
      </h2>
      <p className="mb-8 text-gray-600">
        Fill out the form below to add a new product to your inventory.
      </p>

      <form onSubmit={handleSubmit(handleAddMedicine)} className="space-y-6">
        {/* --- FORM FIELDS (No changes here) --- */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
          {/* Item Name */}
          <div className="form-control">
            <label className="label font-medium text-gray-700">Item Name</label>
            <input
              type="text"
              placeholder="e.g., Napa"
              className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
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
              placeholder="e.g., Paracetamol"
              className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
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
              className="select-bordered select w-full focus:border-lime-400 focus:ring-lime-400"
              {...register('category', { required: 'Category is required' })}
              defaultValue=""
            >
              <option disabled value="">
                Select a category
              </option>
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

          {watchedCategory === 'Other' && (
            <div className="form-control">
              <label className="label font-medium text-gray-700">
                Please Specify Category
              </label>
              <input
                type="text"
                placeholder="e.g., Spray, Patch"
                className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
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
              placeholder="e.g., Beximco Pharma"
              className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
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
              Mass Unit (e.g., 500mg, 10ml, 100 IU/vial)
            </label>
            <input
              type="text"
              placeholder="e.g., 500mg"
              className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
              {...register('massUnit', {
                required: 'Mass unit is required',
                pattern: {
                  value: /^\d+(\.\d+)?\s*.+$/,
                  message:
                    'Invalid format. Must start with a number followed by a unit (e.g., "500mg").',
                },
              })}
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
              placeholder="e.g., 10.50"
              className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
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

        <div className="form-control">
          <label className="label font-medium text-gray-700">
            Short Description
          </label>
          <textarea
            placeholder="A brief description of the medicine..."
            className="textarea-bordered textarea h-24 w-full focus:border-lime-400 focus:ring-lime-400"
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

        <div className="form-control space-y-4">
          <label className="label font-medium text-gray-700">
            Medicine Image
          </label>
          <div className="join grid grid-cols-2">
            <button
              type="button"
              className={`btn join-item ${imageInputType === 'file' ? 'btn-active' : ''}`}
              onClick={() => setImageInputType('file')}
            >
              <UploadCloud size={16} /> Upload File
            </button>
            <button
              type="button"
              className={`btn join-item ${imageInputType === 'url' ? 'btn-active' : ''}`}
              onClick={() => setImageInputType('url')}
            >
              <LinkIcon size={16} /> Use URL
            </button>
          </div>

          {imageInputType === 'file' ? (
            <div>
              <input
                type="file"
                className="file-input-bordered file-input w-full focus:border-lime-400 focus:ring-lime-400"
                {...register('imageFile', {
                  required:
                    imageInputType === 'file'
                      ? 'An image file is required.'
                      : false,
                })}
              />
              {errors.imageFile && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.imageFile.message}
                </p>
              )}
            </div>
          ) : (
            <div>
              <input
                type="url"
                placeholder="https://example.com/image.jpg"
                className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
                {...register('imageUrl', {
                  required:
                    imageInputType === 'url'
                      ? 'An image URL is required.'
                      : false,
                  pattern: {
                    value: /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/i,
                    message: 'Please enter a valid image URL.',
                  },
                })}
              />
              {errors.imageUrl && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.imageUrl.message}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="form-control pt-4">
          <button
            type="submit"
            disabled={isAddingMedicine}
            className="btn btn-block transform rounded-lg border-none bg-lime-300 text-lg font-bold text-gray-900 transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#E9EDC9] disabled:scale-100 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            {isAddingMedicine ? (
              <span className="loading loading-spinner"></span>
            ) : (
              <PlusCircle className="h-6 w-6" />
            )}
            {isAddingMedicine ? 'Adding Medicine...' : 'Add Medicine'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddMedicine;
