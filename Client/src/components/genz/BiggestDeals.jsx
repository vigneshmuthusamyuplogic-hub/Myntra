import { useNavigate } from "react-router-dom";

function BiggestDeals() {
  const navigate = useNavigate();
  const banners = [
    { src: "/genz/biggestDeals/1.webp", link: "/banner/1" },
    { src: "/genz/biggestDeals/2.webp", link: "/banner/2" },
    { src: "/genz/biggestDeals/3.webp", link: "/banner/3" },
    { src: "/genz/biggestDeals/4.webp", link: "/banner/4" },
    { src: "/genz/biggestDeals/5.webp", link: "/banner/5" },
    { src: "/genz/biggestDeals/6.webp", link: "/banner/6" },
    { src: "/genz/biggestDeals/7.webp", link: "/banner/7" },
    { src: "/genz/biggestDeals/8.webp", link: "/banner/8" },
    { src: "/genz/biggestDeals/9.webp", link: "/banner/9" },
    { src: "/genz/biggestDeals/10.webp", link: "/banner/10" },
    { src: "/genz/biggestDeals/11.webp", link: "/banner/11" },
    { src: "/genz/biggestDeals/12.webp", link: "/banner/12" },
    { src: "/genz/biggestDeals/13.webp", link: "/banner/13" },
    { src: "/genz/biggestDeals/14.webp", link: "/banner/14" },
    { src: "/genz/biggestDeals/15.webp", link: "/banner/15" },
  ];
    
  return (
    <section>
      <h1 className="uppercase textPrimaryColor tracking-[0.15em] font-bold mb-3 sm:mb-8 md:mb-10 lg:mb-12 text-[1rem] sm:text-[1.25rem] md:text-[1.5rem] lg:text-[1.8rem] ml-4 sm:ml-6 md:ml-12 lg:ml-[90px]">
        Biggest Deals on top drips</h1>
      <div className=" grid  grid-cols-3 md:grid-cols-5 gap-2 lg:gap-4 ">
        {banners.map((banner, index) => (
          <a onClick={()=>navigate(`/${banner.link}`)} key={index} className="favorite-item">
            <img src={banner.src} alt={`Favorite Brand ${index + 1}`} className="favorite-image" />
          </a>
        ))}
      </div>
    </section>
  )
}

export default BiggestDeals