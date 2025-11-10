
function Ads() {
  return (
    <section className="">
      <div className="flex flex-col sm:flex-row">
        <div className="w-full sm:w-1/2">
          <img 
            src="/genz/ads/1.webp" 
            alt="ad1" 
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </div>
        <div className="w-full sm:w-1/2">
          <img 
            src="/genz/ads/2.webp" 
            alt="ad2" 
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

export default Ads