import { useNavigate } from "react-router-dom";

function FashionEssentials() {
  const navigate = useNavigate();
  const banners = [
    { src: "/kids/fashionEssential/1.webp", link: "/banner/1" },
    { src: "/kids/fashionEssential/2.webp", link: "/banner/2" },
    { src: "/kids/fashionEssential/3.webp", link: "/banner/3" },
    { src: "/kids/fashionEssential/4.webp", link: "/banner/4" },
    { src: "/kids/fashionEssential/5.webp", link: "/banner/5" },
    { src: "/kids/fashionEssential/6.webp", link: "/banner/6" },
    { src: "/kids/fashionEssential/7.webp", link: "/banner/7" },
    { src: "/kids/fashionEssential/8.webp", link: "/banner/8" },
    { src: "/kids/fashionEssential/9.webp", link: "/banner/9" },
    { src: "/kids/fashionEssential/10.webp", link: "/banner/10" },
  ];
    
  return (
    <section>
      {/* <h1 className="uppercase  textPrimaryColor tracking-[0.15em] text-[1.8em] font-bold ml-[90px] mb-12" > */}
      <h1 className="uppercase textPrimaryColor tracking-[0.15em] font-bold mb-3 sm:mb-8 md:mb-10 lg:mb-12 text-[1rem] sm:text-[1.25rem] md:text-[1.5rem] lg:text-[1.8rem] ml-4 sm:ml-6 md:ml-12 lg:ml-[90px]">
        Fashion & essentials</h1>
      <div className="favorites grid grid-cols-5 ">
        {banners.map((banner, index) => (
          <a onClick={()=>navigate(`/${banner.link}`)} key={index} className="favorite-item">
            <img src={banner.src} alt={`Favorite Brand ${index + 1}`} className="favorite-image" />
          </a>
        ))}
      </div>
    </section>
  )
}

export default FashionEssentials