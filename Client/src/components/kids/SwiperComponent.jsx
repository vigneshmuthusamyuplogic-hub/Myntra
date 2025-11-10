import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const SwiperComponent = () => {
  const banners = [
    { src: "/kids/banner/1.webp", link: "/banner/1" },
    { src: "/kids/banner/2.jpg", link: "/banner/2" },
    { src: "/kids/banner/3.webp", link: "/banner/3" },
    { src: "/kids/banner/4.webp", link: "/banner/4" },
    { src: "/kids/banner/5.webp", link: "/banner/5" },
  ];

  return (
    <div className="w-full max-w-full mx-auto flex flex-col items-center">
      {/* Swiper */}
      <Swiper
        modules={[  Pagination, Autoplay]}
        autoplay={{
          delay: 2500,          
          disableOnInteraction: false, 
          pauseOnMouseEnter: true,  
        }}
        pagination={{ el: ".custom-pagination", clickable: true }}
        spaceBetween={0}
        slidesPerView={1}
        className="w-full"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={index}>
            <a href={banner.link}>
              <img
                src={banner.src}
                alt={`Banner ${index + 1}`}
                className=" w-full object-cover"
              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Dots BELOW the swiper */}
      <div className="custom-pagination mt-[.2vw]"></div>

      <style>
        {`
          .custom-pagination {
            text-align: center;
          }
          .custom-pagination .swiper-pagination-bullet {
            background: #555;
            opacity: 0.4;
            max-width: 7px;
            max-height: 7px;
            min-width: 4px;
            min-height: 4px;
            margin: 0 4px;
            transition: all 0.3s ease;
          }
          .custom-pagination .swiper-pagination-bullet-active {
            background: #000;
            opacity: 1;
            width: 8px;
            height: 8px;
          }
        `}
      </style>
    </div>
  );
};

export default SwiperComponent;
