import React from "react";

const ThirdSection = () => {
  const thirdSectionImages = [
    { src: "/banner/category-1.webp", link: "/men" },
    { src: "/banner/category-2.webp", link: "/men" },
    { src: "/banner/category-3.webp", link: "/men" },
    { src: "/banner/category-4.webp", link: "/men" },
    { src: "/banner/category-5.webp", link: "/men" },
    { src: "/banner/category-6.webp", link: "/men" },
    { src: "/banner/category-7.webp", link: "/men" },
    { src: "/banner/category-8.webp", link: "/men" },
    { src: "/banner/category-9.webp", link: "/men" },
    { src: "/banner/category-10.webp", link: "/men" },
    { src: "/banner/category-11.webp", link: "/men" },
    { src: "/banner/category-12.webp", link: "/men" },
    { src: "/banner/category-13.webp", link: "/men" },
    { src: "/banner/category-14.webp", link: "/men" },
    { src: "/banner/category-15.webp", link: "/men" },
    { src: "/banner/category-16.webp", link: "/men" },
    { src: "/banner/category-17.webp", link: "/men" },
    { src: "/banner/category-18.webp", link: "/men" },
    { src: "/banner/category-19.webp", link: "/men" },
    { src: "/banner/category-20.webp", link: "/men" },
    { src: "/banner/category-21.webp", link: "/men" },
    { src: "/banner/category-22.webp", link: "/men" },
    { src: "/banner/category-23.webp", link: "/men" },
    { src: "/banner/category-24.webp", link: "/men" },
    { src: "/banner/category-25.webp", link: "/men" },
    { src: "/banner/category-26.webp", link: "/men" },
    { src: "/banner/category-27.webp", link: "/men" },
    { src: "/banner/category-28.webp", link: "/men" },
    { src: "/banner/category-29.webp", link: "/men" },
    { src: "/banner/category-30.webp", link: "/men" },
    { src: "/banner/category-31.webp", link: "/men" },
    { src: "/banner/category-32.webp", link: "/men" },
    { src: "/banner/category-33.webp", link: "/men" },
  ];

  const firstImages = thirdSectionImages.slice(0, 30);
  const lastThreeImages = thirdSectionImages.slice(30);

  return (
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
  );
};

export default ThirdSection;
