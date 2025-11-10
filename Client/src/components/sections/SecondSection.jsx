import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

const SecondSwiper = ({
  mainBanner = "",
  images = [],
  slidesPerView = 5,
  slidesPerGroup = 5,
  autoplayDelay = 5000,
  showPagination = true,
  showNavigation = false,
  className = "px-2",
}) => {
  return (
    <div className={`w-full ${className}`}>
      {mainBanner && (
        <img
          src={mainBanner}
          alt="Main Banner"
          className="w-full px-4 mb-4"
          loading="lazy"
        />
      )}

      {/* Swiper Section */}
      <div className="w-full overflow-hidden hidden sm:block px-13">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{
            delay: autoplayDelay,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={showPagination ? { clickable: true } : false}
          navigation={showNavigation}
          loop={true}
          slidesPerView={slidesPerView}
          slidesPerGroup={slidesPerGroup}
          spaceBetween={0}
          speed={600}
          className="reusable-swiper"
        >
          {images.map((banner, index) => (
            <SwiperSlide key={index}>
              <a
                href={banner.link}
                className="block hover:opacity-90 transition-opacity"
              >
                <img
                  src={banner.src}
                  alt={`Slide ${index + 1}`}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Pagination Styling */}
      <style>
        {`
          .swiper-pagination {
            text-align: center;
            padding: 10px 0;
          }

          .swiper-pagination-bullet {
            background-color: #6b7280;
            opacity: 0.6;
            width: 8px;
            height: 8px;
            margin: 0 6px;
            border-radius: 50%;
            transition: all 0.3s ease-in-out;
          }

          .swiper-pagination-bullet-active {
            background-color: #000;
            opacity: 1;
            transform: scale(1.2);
          }
        `}
      </style>
    </div>
  );
};

export default SecondSwiper;

