import React from "react";
import BannerSlider from "../components/banner/BannerSlider";
import ThirdSection from "../components/sections/ThirdSection";
import ReusableSwiper from "../components/sections/ReusableSwiper";
import SecondSwiper from "../components/sections/SecondSection";

const Home = () => {
  const sectionimages = [
    { src: "/banner/fliperdown-1.webp", link: "/men" },
    { src: "/banner/fliperdown-2.webp", link: "/men" },
    { src: "/banner/fliperdown-3.webp", link: "/men" },
    { src: "/banner/fliperdown-4.webp", link: "/men" },
    { src: "/banner/fliperdown-5.webp", link: "/men" },
    { src: "/banner/fliperdown-6.webp", link: "/men" },
    { src: "/banner/fliperdown-7.webp", link: "/men" },
    { src: "/banner/fliperdown-8.webp", link: "/men" },
    { src: "/banner/fliperdown-9.webp", link: "/men" },
    { src: "/banner/fliperdown-10.webp", link: "/men" },
    { src: "/banner/fliperdown-11.webp", link: "/men" },
    { src: "/banner/fliperdown-12.webp", link: "/men" },
    { src: "/banner/fliperdown-13.webp", link: "/men" },
    { src: "/banner/fliperdown-14.webp", link: "/men" },
    { src: "/banner/fliperdown-15.webp", link: "/men" },
    { src: "/banner/fliperdown-16.webp", link: "/men" },
    { src: "/banner/fliperdown-17.webp", link: "/men" },
    { src: "/banner/fliperdown-18.webp", link: "/men" },
    { src: "/banner/fliperdown-19.webp", link: "/men" },
    { src: "/banner/fliperdown-20.webp", link: "/men" },
  ];

  const sectionTwoImages = [
    { src: "/banner/swiperdown-1.webp", link: "/men" },
    { src: "/banner/swiperdown-2.webp", link: "/men" },
    { src: "/banner/swiperdown-3.webp", link: "/men" },
    { src: "/banner/swiperdown-4.webp", link: "/men" },
    { src: "/banner/swiperdown-5.webp", link: "/men" },
    { src: "/banner/swiperdown-6.webp", link: "/men" },
    { src: "/banner/swiperdown-7.webp", link: "/men" },
    { src: "/banner/swiperdown-8.webp", link: "/men" },
    { src: "/banner/swiperdown-9.webp", link: "/men" },
    { src: "/banner/swiperdown-10.webp", link: "/men" },
    { src: "/banner/swiperdown-11.webp", link: "/men" },
    { src: "/banner/swiperdown-12.webp", link: "/men" },
    { src: "/banner/swiperdown-13.webp", link: "/men" },
    { src: "/banner/swiperdown-14.webp", link: "/men" },
    { src: "/banner/swiperdown-15.webp", link: "/men" },
    { src: "/banner/swiperdown-16.webp", link: "/men" },
    { src: "/banner/swiperdown-17.webp", link: "/men" },
    { src: "/banner/swiperdown-18.webp", link: "/men" },
    { src: "/banner/swiperdown-19.webp", link: "/men" },
    { src: "/banner/swiperdown-20.webp", link: "/men" },
  ];

  return (
    <>
      <BannerSlider />
      <ReusableSwiper
        images={sectionimages}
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
      <ThirdSection />
    </>
  );
};

export default Home;
