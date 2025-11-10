import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const BannerSlider = () => {
  // const banners = [
  //   { src: "/banner/ban-1.webp", link: "/men" },
  //   { src: "/banner/ban-2.webp", link: "/women" },
  //   { src: "/banner/ban-3.webp", link: "/kids" },
  //   { src: "/banner/ban-4.webp", link: "/beauty" },
  //   { src: "/banner/ban-5.webp", link: "/home-living" },
  //   { src: "/banner/ban-6.webp", link: "/home-living" },
  //   { src: "/banner/ban-7.webp", link: "/home-living" },
  //   { src: "/banner/ban-8.webp", link: "/home-living" },
  //   { src: "/banner/ban-9.webp", link: "/home-living" },
  //   { src: "/banner/ban-10.webp", link: "/home-living" },
  //   { src: "/banner/ban-11.webp", link: "/home-living" },
  //   { src: "/banner/ban-12.webp", link: "/home-living" },
  //   { src: "/banner/ban-13.webp", link: "/home-living" },
  // ];

  return (


    
    <div className="w-full max-w-full mx-auto flex flex-col items-center">
      {/* Swiper */}
      <div className=" px-2  lg:px-12 pt-6"> 
  <img src="/banner/banner.webp" alt="" />
        <div className="flex w-full mt-0.5">
          <img src="/banner/banner-1.webp" alt="" className="w-1/2 h-auto block" />
          <img src="/banner/banner-2.webp" alt="" className="w-1/2 h-auto block" />
        </div>
      </div>
      <div className="flex w-full  px-13 ">
         <img src="/banner/bannerdown-1.webp" alt="bannerdown-1.webp" className="w-1/2 h-auto block" />
         <img src="/banner/bannerdown-2.webp" alt="bannerdown-2.webp" className="w-1/2 h-auto block" />
      </div>
  <img src="/banner/fliper.webp" alt="fliper" className="px-13" />
  <img src="/banner/fliperdown.webp" alt="fliperdown" className="w-full px-13 py-4" />



      {/* <Swiper
        modules={[Pagination]}
        pagination={{ el: ".custom-pagination", clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        className="w-full"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={index}>
            <a href={banner.link}>
              <img
                src={banner.src}
                alt={`Banner ${index + 1}`}
                className="w-full h-[500px] object-contain"
              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper> */}




      {/* Dots BELOW the swiper */}
      {/* <div className="custom-pagination mt-4"></div>

      <style>
        {`
          .custom-pagination {
            text-align: center;
          }
          .custom-pagination .swiper-pagination-bullet {
            background: #555;
            opacity: 0.6;
            width: 10px;
            height: 10px;
            margin: 0 4px;
            transition: all 0.3s ease;
          }
          .custom-pagination .swiper-pagination-bullet-active {
            background: #000;
            opacity: 1;
            width: 12px;
            height: 12px;
          }
        `}
      </style> */}
    </div>
  );
};

export default BannerSlider;
