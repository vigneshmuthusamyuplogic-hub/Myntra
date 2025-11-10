import Navbar from "../components/Nav/Navbar";
import Footer from "../components/footer/Footer";
import FeaturedBrands from "../components/homeMenu/FeaturedBrands";
import FirstImg from "../components/homeMenu/FirstImg";
import GetInspired from "../components/homeMenu/GetInspired";
import Nice from "../components/homeMenu/Nice";

const HomeMenu = () => {
  return (
    <div >
    <div className=" px-2 lg:px-16 py-8 ">
    <FirstImg/>

    <div className=" pt-2 sm:pt-4 lg:py-12 md:py-8 sm:py-6 py-4">
      <Nice />
    </div>
    <div className=" pt-2 sm:pt-4 lg:py-12 md:py-8 sm:py-6 py-4">
      <GetInspired />
    </div>
    <div className=" md:py-8 sm:py-6 py-4">
      <FeaturedBrands/>
    </div>

    </div>
    <div className=" pt-2 sm:pt-4 lg:py-12 md:py-8 sm:py-6 py-4">
    </div>
    </div>
  );
};

export default HomeMenu;