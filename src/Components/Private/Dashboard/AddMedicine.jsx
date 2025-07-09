import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { PlusCircle, UploadCloud, Link as LinkIcon } from 'lucide-react';
import axios from 'axios';
import Swal from 'sweetalert2';
import useAuth from '../../../Auth/useAuth';
import useAddMedicine from '../../../Hooks/Sellers/useAddMedicine';

// --- Configuration ---
const categories = ['Tablet', 'Syrup', 'Capsule', 'Injection', 'Other'];
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`;

// --- Component ---
const AddMedicine = () => {
  const [imageInputType, setImageInputType] = useState('file'); // 'file' or 'url'

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const { addMedicine, isAddingMedicine } = useAddMedicine();
  const { user } = useAuth();

  const handleAddMedicine = async (data) => {
    let imageUrl = '';

    try {
      // Determine the image URL based on the selected input type
      if (imageInputType === 'file') {
        if (!data.imageFile || data.imageFile.length === 0) {
          throw new Error('Please select an image file to upload.');
        }
        // 1. Upload image to ImgBB
        console.log('Uploading image file...');
        const formData = new FormData();
        formData.append('image', data.imageFile[0]);
        // Axios will automatically set the correct 'Content-Type' for FormData.
        const res = await axios.post(image_hosting_api, formData);

        if (res.data.success) {
          imageUrl = res.data.data.display_url;
          console.log('Image uploaded successfully:', imageUrl);
        } else {
          throw new Error('Image hosting service responded with an error.');
        }
      } else {
        // Use the direct URL provided by the user
        if (!data.imageUrl) {
          throw new Error('Please provide a valid image URL.');
        }
        imageUrl = data.imageUrl;
        console.log('Using direct image URL:', imageUrl);
      }

      // 2. Prepare the final medicine data object
      const medicineData = {
        name: data.name,
        genericName: data.genericName,
        shortDescription: data.shortDescription,
        image: imageUrl,
        category: data.category,
        company: data.company,
        massUnit: data.massUnit,
        price: parseFloat(data.price),
        discount: parseInt(data.discount, 10) || 0,
        sellerEmail: user?.email,
        sellerName: user?.displayName,
      };

      // 3. Call the mutation to save data
      await addMedicine(medicineData);
      reset(); // Clear form
    } catch (error) {
      console.error('Failed to add medicine:', error);
      Swal.fire({
        title: 'Operation Failed!',
        text: error.message || 'Could not add the medicine. Please try again.',
        icon: 'error',
      });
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
        {/* --- 2-COLUMN GRID FOR STANDARD INPUTS --- */}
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
              Mass Unit (e.g., 500mg)
            </label>
            <input
              type="text"
              placeholder="e.g., 500mg"
              className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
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
              placeholder="e.g., 10.50"
              className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
              {...register('price', {
                required: 'Price is required',
                valueAsNumber: true,
              })}
            />
            {errors.price && (
              <p className="mt-1 text-sm text-red-500">
                {errors.price.message}
              </p>
            )}
          </div>

          {/* Discount Percentage - Spanning full width in the grid for emphasis */}
          <div className="form-control md:col-span-2">
            <label className="label font-medium text-gray-700">
              Discount (%)
            </label>
            <input
              type="number"
              defaultValue="0"
              className="input-bordered input w-full focus:border-lime-400 focus:ring-lime-400"
              {...register('discount', { valueAsNumber: true })}
            />
          </div>
        </div>

        {/* --- FULL-WIDTH FIELD FOR DESCRIPTION --- */}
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

        {/* --- IMAGE UPLOAD SECTION --- */}
        <div className="form-control space-y-4">
          <label className="label font-medium text-gray-700">
            Medicine Image
          </label>
          {/* Toggle Buttons */}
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

          {/* Conditional Inputs */}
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

        {/* --- SUBMIT BUTTON --- */}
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
