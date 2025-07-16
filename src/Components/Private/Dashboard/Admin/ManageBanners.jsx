import { ShieldCheck, ShieldOff, Image, ListChecks } from 'lucide-react';
import useManageBanners from '../../../../Hooks/Admin/useManageBanners';

const ManageBanners = () => {
  const { allAds, isLoading, toggleBannerStatus, isToggling } =
    useManageBanners();

  const handleToggle = (ad) => {
    toggleBannerStatus(ad._id);
  };

  if (isLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="loading loading-lg loading-dots text-lime-500"></span>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-white p-4 shadow-lg sm:p-8">
      <h2 className="text-2xl font-bold text-gray-800 sm:text-3xl">
        Manage Banners
      </h2>
      <p className="mt-1 mb-6 text-gray-500">
        Approve or remove advertisements from the homepage banner.
      </p>

      {/* Desktop Table */}
      <div className="hidden overflow-x-auto rounded-lg border border-gray-200 sm:block">
        <table className="table w-full">
          <thead className="bg-gray-50 text-sm text-gray-700 uppercase">
            <tr>
              <th>
                <Image size={16} />
              </th>
              <th>Medicine Name</th>
              <th>Seller Email</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {allAds.length > 0 ? (
              allAds.map((ad) => (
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
                  <td>{ad.sellerEmail}</td>
                  <td className="text-center">
                    <button
                      onClick={() => handleToggle(ad)}
                      disabled={isToggling}
                      className={`btn btn-sm ${
                        ad.isBanner
                          ? 'btn-outline btn-error'
                          : 'btn-outline btn-success'
                      }`}
                    >
                      {ad.isBanner ? (
                        <>
                          <ShieldOff size={16} /> Remove Banner
                        </>
                      ) : (
                        <>
                          <ShieldCheck size={16} /> Make Banner
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="py-16 text-center">
                  <div className="flex flex-col items-center justify-center gap-3">
                    <ListChecks size={48} className="text-gray-400" />
                    <h3 className="text-xl font-semibold text-gray-700">
                      No Advertisement Requests
                    </h3>
                    <p className="text-gray-500">
                      Sellers have not submitted any ads for review yet.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout */}
      <div className="grid gap-4 sm:hidden">
        {allAds.length > 0 ? (
          allAds.map((ad) => (
            <div
              key={ad._id}
              className="flex flex-col rounded-lg border border-gray-200 p-4 shadow-sm"
            >
              <div className="mb-3 flex items-center">
                <div className="mask h-12 w-12 overflow-hidden mask-squircle">
                  <img
                    src={ad.image}
                    alt={ad.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="ml-3">
                  <h4 className="text-lg font-bold">{ad.title}</h4>
                  <p className="text-sm text-gray-600">{ad.sellerEmail}</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle(ad)}
                disabled={isToggling}
                className={`btn ${
                  ad.isBanner
                    ? 'btn-outline btn-error'
                    : 'btn-outline btn-success'
                } w-full`}
              >
                {ad.isBanner ? (
                  <>
                    <ShieldOff size={16} /> Remove Banner
                  </>
                ) : (
                  <>
                    <ShieldCheck size={16} /> Make Banner
                  </>
                )}
              </button>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 py-12">
            <ListChecks size={48} className="text-gray-400" />
            <h3 className="text-xl font-semibold text-gray-700">
              No Advertisement Requests
            </h3>
            <p className="text-gray-500">
              Sellers have not submitted any ads for review yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageBanners;
