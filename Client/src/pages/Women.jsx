import React from "react";
import ReusableSwiper from "../components/sections/ReusableSwiper";
import SecondSwiper from "../components/sections/SecondSection";

const Women = () => {
  const wemonimages = [
    { src: "/women/slider-1.webp", link: "/women" },
    { src: "/women/slider-2.webp", link: "/women" },
    { src: "/women/slider-3.webp", link: "/women" },
    { src: "/women/slider-4.webp", link: "/women" },
    { src: "/women/slider-5.webp", link: "/women" },
    { src: "/women/slider-6.webp", link: "/women" },
    { src: "/women/slider-7.webp", link: "/women" },
    { src: "/women/slider-8.webp", link: "/women" },
    { src: "/women/slider-9.webp", link: "/women" },
    { src: "/women/slider-10.webp", link: "/women" },
    { src: "/women/slider-11.webp", link: "/women" },
    { src: "/women/slider-12.webp", link: "/women" },
    { src: "/women/slider-13.webp", link: "/women" },
    { src: "/women/slider-14.webp", link: "/women" },
    { src: "/women/slider-15.webp", link: "/women" },
    { src: "/women/slider-16.webp", link: "/women" },
    { src: "/women/slider-17.webp", link: "/women" },
    { src: "/women/slider-18.webp", link: "/women" },
    { src: "/women/slider-19.webp", link: "/women" },
    { src: "/women/slider-20.webp", link: "/women" },
  ];

  const sectionTwoImages = [
    { src: "/women/slider-1.webp", link: "/women" },
    { src: "/women/slider-2.webp", link: "/women" },
    { src: "/women/slider-3.webp", link: "/women" },
    { src: "/women/slider-4.webp", link: "/women" },
    { src: "/women/slider-5.webp", link: "/women" },
    { src: "/women/slider-6.webp", link: "/women" },
    { src: "/women/slider-7.webp", link: "/women" },
    { src: "/women/slider-8.webp", link: "/women" },
    { src: "/women/slider-9.webp", link: "/women" },
    { src: "/women/slider-10.webp", link: "/women" },
    { src: "/women/slider-11.webp", link: "/women" },
    { src: "/women/slider-12.webp", link: "/women" },
    { src: "/women/slider-13.webp", link: "/women" },
    { src: "/women/slider-14.webp", link: "/women" },
    { src: "/women/slider-15.webp", link: "/women" },
    { src: "/women/slider-16.webp", link: "/women" },
    { src: "/women/slider-17.webp", link: "/women" },
    { src: "/women/slider-18.webp", link: "/women" },
    { src: "/women/slider-19.webp", link: "/women" },
    { src: "/women/slider-20.webp", link: "/women" },
  ];

  const thirdSectionImages = [
    { src: "/women/category-1.webp", link: "/women" },
    { src: "/women/category-2.webp", link: "/women" },
    { src: "/women/category-3.webp", link: "/women" },
    { src: "/women/category-4.webp", link: "/women" },
    { src: "/women/category-5.webp", link: "/women" },
    { src: "/women/category-6.webp", link: "/women" },
    { src: "/women/category-7.webp", link: "/women" },
    { src: "/women/category-8.webp", link: "/women" },
    { src: "/women/category-9.webp", link: "/women" },
    { src: "/women/category-10.webp", link: "/women" },
    { src: "/women/category-11.webp", link: "/women" },
    { src: "/women/category-12.webp", link: "/women" },
    { src: "/women/category-13.webp", link: "/women" },
    { src: "/women/category-14.webp", link: "/women" },
    { src: "/women/category-15.webp", link: "/women" },
  ];

  const firstImages = thirdSectionImages.slice(0, 12);
  const lastThreeImages = thirdSectionImages.slice(12);

  return (
    <>
      <div className="w-full max-w-full mx-auto flex flex-col items-center">
        {/* Swiper */}
        <div className=" px-2 lg:px-12 pt-6">
          <img src="/women/banner.webp" alt=""  />
          <div className="flex w-full mt-0.5">
            <img
              src="/women/banner-1.webp"
              alt=""
              className="w-1/2 h-auto block"
            />
            <img
              src="/women/banner-2.webp"
              alt=""
              className="w-1/2 h-auto block"
            />
          </div>
        </div>
        <img
          src="/women/banner-3.webp"
          alt="fliper"
          className="px-2 lg:px-13"
          
        />
        <img
          src="/women/banner-4.webp"
          alt="fliperdown"
          className="w-full px-2 lg:px-13 py-4"
          
        />

        <ReusableSwiper
          images={wemonimages}
          slidesPerView={5}
          slidesPerGroup={5}
          autoplayDelay={5000}
          showPagination={true}
        />

        <SecondSwiper
          mainBanner="/women/carzydeals.webp"
          images={sectionTwoImages}
          slidesPerView={5}
          slidesPerGroup={5}
          autoplayDelay={5000}
          showNavigation={false}
          showPagination={false}
          className="bg-gray-50 py-4"
        />

        <>
          <img src="/banner/shopbycategory.webp" alt="Shop by Category" />

          {/* Grid for first 30 images */}
          <div className="grid grid-cols-6">
            {firstImages.map((item, index) => (
              <a href={item.link} key={index} className="block">
                <img
                  src={item.src}
                  alt={`Category ${index + 1}`}
                  className="w-full h-auto object-cover"
                />
              </a>
            ))}
          </div>

          {/* Centered last 3 images */}
          <div className="flex justify-center items-center ">
            {lastThreeImages.map((item, index) => (
              <a href={item.link} key={index} className="block">
                <img
                  src={item.src}
                  alt={`Category ${index + 31}`}
                  className="w-63  object-cover rounded-lg"
                />
              </a>
            ))}
          </div>
        </>
      </div>
    </>
  );
};

export default Women;
