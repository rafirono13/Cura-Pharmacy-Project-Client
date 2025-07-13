import React, { useEffect } from 'react';
import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';
import useBanners from './../../Hooks/Public/useBanner';

const Banner = () => {
  const { banners, isBannersLoading } = useBanners();

  useEffect(() => {
    if (!isBannersLoading && banners.length > 0) {
      // Initialize Swiper
      new Swiper('.swiper', {
        loop: true,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        effect: 'fade',
        fadeEffect: {
          crossFade: true,
        },
      });
    }
  }, [isBannersLoading, banners]);

  if (isBannersLoading) {
    return (
      <div className="flex h-64 w-full animate-pulse items-center justify-center rounded-lg bg-gray-200">
        <span className="text-gray-500">Loading Banners...</span>
      </div>
    );
  }

  if (banners.length === 0) {
    return null; // Don't render anything if there are no banners
  }

  return (
    <div className="swiper rounded-2xl shadow-lg">
      <div className="swiper-wrapper">
        {banners.map((banner) => (
          <div key={banner._id} className="swiper-slide">
            <img
              src={banner.image}
              alt={banner.title}
              className="h-64 w-full object-cover md:h-96"
            />
            <div className="bg-opacity-40 absolute inset-0 flex items-center justify-center bg-black">
              <h2 className="px-4 text-center text-3xl font-bold text-white md:text-5xl">
                {banner.title}
              </h2>
            </div>
          </div>
        ))}
      </div>
      {/* Add Pagination */}
      <div className="swiper-pagination"></div>
      {/* Add Navigation */}
      <div className="swiper-button-prev text-white"></div>
      <div className="swiper-button-next text-white"></div>
    </div>
  );
};

export default Banner;
