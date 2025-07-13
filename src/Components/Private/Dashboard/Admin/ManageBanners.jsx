import { ShieldCheck, ShieldOff, Image, ListChecks } from 'lucide-react';
import useManageBanners from '../../../../Hooks/Admin/useManageBanners';

const ManageBanners = () => {
  const { allAds, isLoading, toggleBannerStatus, isToggling } =
    useManageBanners();

  const handleToggle = (ad) => {
    // We can pass the whole ad object to the mutation if needed,
    // but the hook only requires the ID.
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
    <div className="w-full rounded-2xl bg-white p-6 shadow-lg sm:p-8">
      <h2 className="text-3xl font-bold text-gray-800">Manage Banners</h2>
      <p className="mt-1 mb-6 text-gray-500">
        Approve or remove advertisements from the homepage banner.
      </p>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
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
                      className={`btn btn-sm ${ad.isBanner ? 'btn-outline btn-error' : 'btn-outline btn-success'}`}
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
    </div>
  );
};

export default ManageBanners;
