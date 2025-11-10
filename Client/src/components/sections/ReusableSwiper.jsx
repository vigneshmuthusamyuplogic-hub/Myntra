// src/components/ReusableSwiper.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const ReusableSwiper = ({
  images = [],
  slidesPerView = 5,
  slidesPerGroup = 5,
  autoplayDelay = 5000,
  showPagination = true,
  showNavigation = false,
  className = "px-2 lg:px-13",
}) => {
  return (
    <div className={`w-full overflow-hidden  sm:block ${className}`}>
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{
          delay: autoplayDelay,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={
          showPagination
            ? {
                el: ".custom-pagination",
                clickable: true,
              }
            : false
        }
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

      {/* Custom Pagination */}
      {showPagination && <div className="custom-pagination "></div>}

      {/* Inline Style */}
      <style>
        {`
          .custom-pagination {
            text-align: center;
            padding: 0px 0;
          }

          .custom-pagination .swiper-pagination-bullet {
            background-color: #6b7280;
            opacity: 0.6;
            max-width: 7px;
            max-height: 7px;
            min-width: 4px;
            min-height: 4px;
            margin: 0 6px;
            border-radius: 50%;
            transition: all 0.3s ease-in-out;
            cursor: pointer;
            display: inline-block;
          }

          .custom-pagination .swiper-pagination-bullet-active {
            background-color: #000;
            opacity: 1;
            width: 8px;
            height: 8px;
            border-radius: 4px;
          }

          .reusable-swiper {
            padding-bottom: 20px;
          }
        `}
      </style>
    </div>
  );
};

export default ReusableSwiper;
