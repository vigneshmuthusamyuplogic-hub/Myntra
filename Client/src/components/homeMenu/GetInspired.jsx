function GetInspired() {
    const images = [
        '/homeMenu/getInspired/1.webp',
        '/homeMenu/getInspired/2.webp',
        '/homeMenu/getInspired/3.webp',
    ];
  return (
    <section>
        <div className="img">
            <img src="/homeMenu/getInspired/title.webp" alt="Get Inspired" />
        </div>
        <div className="images grid grid-cols-3 gap-4  ">
            {images.map((src, index) => (
                <div key={index} className="image-item overflow-hidden">
                    <img src={src} alt={`Get Inspired ${index + 1}`} className="image hover:scale-105 transition-transform duration-300 " />
                </div>
            ))}
        </div>
    </section>
  )
}

export default GetInspired