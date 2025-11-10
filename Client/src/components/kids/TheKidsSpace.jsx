import { useNavigate } from "react-router-dom";

function TheKidsSpace() {
  const navigate = useNavigate();
  const banners = [
    { src: "/kids/theKidsSpace/1.webp", link: "/banner/1" },
    { src: "/kids/theKidsSpace/2.webp", link: "/banner/2" },
  ];
    
  return (
    <section>
      {/* <h1 className="uppercase  textPrimaryColor tracking-[0.15em] text-[1.8em] font-bold ml-[90px] mb-12" > */}
      <h1 className="uppercase textPrimaryColor tracking-[0.15em] font-bold mb-3 sm:mb-8 md:mb-10 lg:mb-12 text-[1rem] sm:text-[1.25rem] md:text-[1.5rem] lg:text-[1.8rem] ml-4 sm:ml-6 md:ml-12 lg:ml-[90px]">
        The Kids Space</h1>
      <div className="favorites grid grid-cols-2 ">
        {banners.map((banner, index) => (
          <a onClick={()=>navigate(`/${banner.link}`)} key={index} className="favorite-item">
            <img src={banner.src} alt={`Favorite Brand ${index + 1}`} className="favorite-image" />
          </a>
        ))}
      </div>
    </section>
  )
}

export default TheKidsSpace