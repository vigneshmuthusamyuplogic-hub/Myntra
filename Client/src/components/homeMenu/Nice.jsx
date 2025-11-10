
function Nice() {
    const rightSideData = [
  {
    title: 'Furnishings & Bed Linen',
    content: [
      'Bed Sheets',
      'Bedding Sets & Bed Covers',
      'Blankets, Quilts & Dohars',
      'Pillows & Pillow Covers',
      'Cushions & Cushion Covers',
      'Curtains',
      'Mats & Dhurries',
      'Carpets',
    ],
  },
  {
    title: 'Bath & Bed Linen',
    content: [
      'Towels & Towel Sets',
      'Bath Robes',
      'Bathroom Accessories',
      'Shower Curtains',
      'Bath Rugs',
    ],
  },
  {
    title: 'Home Décor',
    content: [
      'Pooja Essentials',
      'Laptop Table',
      'Ottomans',
      'Artificial Flowers & Plants',
      'Candles & Candle Holders',
      'Clocks',
      'Planters & Garden Accessories',
      'Home Fragrances',
      'Mirrors',
      'Wall Art',
      'Wall Décor',
      'Wall Shelves',
      'Showpieces & Vases',
    ],
  },
  {
    title: 'Lamps & Lighting',
    content: [
      'Floor Lamps',
      'Table Lamps',
      'Wall Lamp & String Lights',
      'Bathroom Lights & Outdoor Lamps',
      'Ceiling Lamps',
    ],
  },
  {
    title: 'Kitchen & Table',
    content: [
      'Dinnerware',
      'Cups & Mugs',
      'Water Bottles',
      'Bakeware',
      'Trays & Serveware',
      'Bar & Drinkware',
      'Cookware & Kitchen Tools',
      'Kitchen Storage',
      'Table Covers & Furnishings',
    ],
  },
  {
    title: 'Storage & Organisers',
    content: [
      'Organisers',
      'Hooks & Holders',
    ],
  },
];

     const images = [
    { src: "/homeMenu/Nice/1.webp", link: "/banner/1" },
    { src: "/homeMenu/Nice/2.webp", link: "/banner/2" },
    { src: "/homeMenu/Nice/3.webp", link: "/banner/3" },
    { src: "/homeMenu/Nice/4.webp", link: "/banner/4" },
    { src: "/homeMenu/Nice/5.webp", link: "/banner/5" },
    { src: "/homeMenu/Nice/6.webp", link: "/banner/6" },
  ];
  return (
    <section>
        <div className="nice grid  grid-cols-1 sm:grid-cols-2  lg:grid-cols-[72.5%_27.5%] gap-14 ">
            <div className="left  ">
                <div className="title">
                    <h1 className="uppercase textPrimaryColor tracking-[0.15em] font-bold mb-3 sm:mb-8 md:mb-10 lg:mb-12 text-[1rem] sm:text-[1.25rem] md:text-[1.5rem] lg:text-[1.8rem] ml-4 sm:ml-6 md:ml-12">
        nice to see you, come on in!</h1>
                </div>
                <div className="images grid grid-cols-1 lg:grid-cols-2 gap-2 overflow-hidden ">
                    {images.map((image, index) => (
                        <a href={image.link} key={index} className="nice-item hover:scale-105 transition-transform duration-300">
                            <img src={image.src} alt={`Nice Image ${index + 1}`} className="nice-image  " />
                        </a>
                    ))}
                </div>
            </div>
            <div className="right lg:-mt-6 ">
                {rightSideData.map((section, index) => (
                    <div key={index} className="section mb-6 text-[16px]  text-gray-700  ">
                        <ul className=" mb-4">{section.title}</ul>
                        <ul className=" list-inside space-y-1">
                            {section.content.map((item, idx) => (
                                <li key={idx} className=" ">{item}</li>
                            ))} 
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    </section>
)
}

export default Nice