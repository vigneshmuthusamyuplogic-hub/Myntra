import Ads from "../components/genz/Ads";
import SwiperComponent from "../components/genz/SwiperComponent";
import BiggestDeals from "../components/genz/BiggestDeals";

const Genz = () => {
  return (
    <>
    <div className="pt-2 sm:pt-0  lg:py-12 md:py-8 sm:py-6 ">
      <SwiperComponent/>
    </div>

    <div className=" ">
      <Ads />
    </div>
    <div className=" pt-2 sm:pt-4 lg:py-12 md:py-8 sm:py-6 py-4 px-2 sm:px-4 lg:px-12 ">
      <BiggestDeals />
    </div>


    
    </>
  );
};

export default Genz;