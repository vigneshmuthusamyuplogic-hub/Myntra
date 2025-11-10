import { useNavigate } from "react-router-dom";

function FavoutireBrands() {
  const navigate = useNavigate();
  const banners = [
    { src: "/kids/favorites/1.webp", link: "/banner/1" },
    { src: "/kids/favorites/2.webp", link: "/banner/2" },
    { src: "/kids/favorites/3.webp", link: "/banner/3" },
    { src: "/kids/favorites/4.webp", link: "/banner/4" },
    { src: "/kids/favorites/5.webp", link: "/banner/5" },
    { src: "/kids/favorites/6.webp", link: "/banner/6" },
    { src: "/kids/favorites/7.jpg", link: "/banner/7" },
    { src: "/kids/favorites/8.webp", link: "/banner/8" },
    { src: "/kids/favorites/9.webp", link: "/banner/9" },
  ];
    
  return (
    <section>
      <h1 className="uppercase textPrimaryColor tracking-[0.15em] font-bold mb-3 sm:mb-8 md:mb-10 lg:mb-12 text-[1rem] sm:text-[1.25rem] md:text-[1.5rem] lg:text-[1.8rem] ml-4 sm:ml-6 md:ml-12 lg:ml-[90px]">
        Favourite Brands
      </h1>
      <div className="favorites   grid grid-cols-5  md:flex md:items-center  ">
        {banners.map((banner, index) => (
          <a onClick={()=>navigate(`/${banner.link}`)} key={index} className="favorite-item">
            <img src={banner.src} alt={`Favorite Brand ${index + 1}`} className="favorite-image" />
          </a>
        ))}
      </div>
    </section>
  )
}

export default FavoutireBrands