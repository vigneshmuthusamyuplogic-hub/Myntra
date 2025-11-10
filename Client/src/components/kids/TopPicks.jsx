import { useNavigate } from "react-router-dom";

function TopPicks() {
  const navigate = useNavigate();
  const banners = [
    { src: "/kids/topPicks/1.webp", link: "/banner/1" },
    { src: "/kids/topPicks/2.webp", link: "/banner/2" },
    { src: "/kids/topPicks/3.webp", link: "/banner/3" },
    { src: "/kids/topPicks/4.webp", link: "/banner/4" },
    { src: "/kids/topPicks/5.webp", link: "/banner/5" },
    { src: "/kids/topPicks/6.webp", link: "/banner/6" },
    { src: "/kids/topPicks/7.webp", link: "/banner/7" },
    { src: "/kids/topPicks/8.webp", link: "/banner/8" },
    { src: "/kids/topPicks/9.webp", link: "/banner/9" },
    { src: "/kids/topPicks/10.webp", link: "/banner/10" },
    { src: "/kids/topPicks/11.webp", link: "/banner/11" },
  ];
    
  return (
    <section>
      <h1 className="uppercase textPrimaryColor tracking-[0.15em] font-bold mb-3 sm:mb-8 md:mb-10 lg:mb-12 text-[1rem] sm:text-[1.25rem] md:text-[1.5rem] lg:text-[1.8rem] ml-4 sm:ml-6 md:ml-12 lg:ml-[90px]">
        Top Picks</h1>
      <div className="favorites grid grid-cols-4 md:flex md:items-center  ">
        {banners.map((banner, index) => (
          <a onClick={()=>navigate(`/${banner.link}`)} key={index} className="favorite-item">
            <img src={banner.src} alt={`Favorite Brand ${index + 1}`} className="favorite-image" />
          </a>
        ))}
      </div>
    </section>
  )
}

export default TopPicks