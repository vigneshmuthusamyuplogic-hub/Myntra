function FeaturedBrands() {
  const images = [
    "/homeMenu/featuredBrands/1.webp",
    "/homeMenu/featuredBrands/2.webp",
    "/homeMenu/featuredBrands/3.webp",
    "/homeMenu/featuredBrands/4.webp",
    "/homeMenu/featuredBrands/5.webp",
  ];
  return (
    <section>
      <div className="title">
        <img src="/homeMenu/featuredBrands/title.webp" alt="" />
      </div>
      <div className="images grid grid-cols-5 ">
        {images.map((src, index) => (
          <div key={index} className="image-item overflow-hidden ">
            <img
              src={src}
              alt={`Featured Brand ${index + 1}`}
              className="image  hover:scale-105 transition-transform duration-300 "
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedBrands;
