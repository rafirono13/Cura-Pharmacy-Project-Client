import React from 'react';
import { useForm } from 'react-hook-form';
import { Megaphone, Loader2, Image, ListChecks } from 'lucide-react';
import useAdvertisements from '../../../Hooks/Sellers/useAdvertisement';
import useAuth from '../../../Auth/useAuth';

const AskForAd = () => {
  const { sellerMedicines, submittedAds, isLoading, submitAd, isSubmittingAd } =
    useAdvertisements();
  const { user } = useAuth();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleAdSubmit = (formData) => {
    const selectedMedicine = sellerMedicines.find(
      (med) => med._id === formData.medicineId,
    );

    if (!selectedMedicine) {
      console.error('Selected medicine not found!');
      return;
    }

    const adPayload = {
      medicineId: selectedMedicine._id,
      image: selectedMedicine.image,
      title: selectedMedicine.name,
      sellerEmail: user.email,
      sellerName: user.displayName,
    };

    submitAd(adPayload).then(() => {
      reset();
    });
  };

  if (isLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* --- Section 1: Submission Form --- */}
      <div className="w-full rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <h2 className="text-3xl font-bold text-gray-800">Request an Ad</h2>
        <p className="mt-1 mb-6 text-gray-500">
          Select one of your medicines to feature on the homepage banner.
        </p>

        <form onSubmit={handleSubmit(handleAdSubmit)} className="space-y-4">
          <div className="form-control">
            <label className="label font-medium text-gray-700">
              Select a Medicine
            </label>
            <select
              className="select-bordered select w-full focus:border-lime-400 focus:ring-lime-400"
              defaultValue=""
              {...register('medicineId', {
                required: 'You must select a medicine.',
              })}
            >
              <option disabled value="">
                -- Choose a product --
              </option>
              {sellerMedicines.map((med) => (
                <option key={med._id} value={med._id}>
                  {med.name} ({med.company})
                </option>
              ))}
            </select>
            {errors.medicineId && (
              <p className="mt-1 text-sm text-red-500">
                {errors.medicineId.message}
              </p>
            )}
          </div>

          <div className="form-control pt-2">
            <button
              type="submit"
              disabled={isSubmittingAd}
              className="btn btn-block transform rounded-lg border-none bg-lime-300 text-lg font-bold text-gray-900 transition-all hover:scale-105 hover:bg-[#E9EDC9] disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {isSubmittingAd ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ) : (
                <Megaphone className="h-6 w-6" />
              )}
              {isSubmittingAd ? 'Submitting...' : 'Submit for Review'}
            </button>
          </div>
        </form>
      </div>

      {/* --- Section 2: Submitted Ads History --- */}
      <div className="w-full rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <h2 className="text-3xl font-bold text-gray-800">Your Ad Requests</h2>
        <p className="mt-1 mb-6 text-gray-500">
          Track the status of your submitted advertisements.
        </p>

        {/* ✅ RESPONSIVE DISPLAY LOGIC */}
        {submittedAds.length > 0 ? (
          <div>
            {/* Desktop Table (Visible on md screens and up) */}
            <div className="hidden overflow-x-auto rounded-lg border border-gray-200 md:block">
              <table className="table w-full">
                <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
                  <tr>
                    <th>
                      <Image size={16} />
                    </th>
                    <th>Medicine Name</th>
                    <th className="text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {submittedAds.map((ad) => (
                    <tr key={ad._id} className="hover:bg-gray-50">
                      <td>
                        <div className="avatar">
                          <div className="mask h-12 w-12 mask-squircle">
                            <img src={ad.image} alt={ad.title} />
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="font-bold">{ad.title}</div>
                      </td>
                      <td className="text-center">
                        {ad.isBanner ? (
                          <span className="badge badge-outline badge-success">
                            Live on Banner
                          </span>
                        ) : (
                          <span className="badge badge-outline badge-warning">
                            Pending Review
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards (Visible on screens smaller than md) */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
              {submittedAds.map((ad) => (
                <div
                  key={ad._id}
                  className="flex items-center gap-4 rounded-xl bg-gray-50 p-4 shadow-sm ring-1 ring-gray-200"
                >
                  <div className="avatar">
                    <div className="w-16 rounded-lg">
                      <img src={ad.image} alt={ad.title} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-gray-800">{ad.title}</div>
                    <div className="mt-1">
                      {ad.isBanner ? (
                        <span className="badge badge-sm badge-success">
                          Live on Banner
                        </span>
                      ) : (
                        <span className="badge badge-sm badge-warning">
                          Pending Review
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="py-12 text-center">
            <div className="flex flex-col items-center justify-center gap-3">
              <ListChecks size={40} className="text-gray-400" />
              <h3 className="text-lg font-semibold text-gray-600">
                No Requests Submitted
              </h3>
              <p className="text-gray-500">
                Use the form above to request your first ad.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AskForAd;
