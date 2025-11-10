import BudgetBuy from "../components/kids/BudgetBuy";
import ExploreMore from "../components/kids/ExploreMore";
import FashionEssentials from "../components/kids/FashionEssentials";
import FavoutireBrands from "../components/kids/FavoutireBrands";
import IconicBrands from "../components/kids/IconicBrands";
import ShopMoreBrands from "../components/kids/ShopMoreBrands";
import SwiperComponent from "../components/kids/SwiperComponent";
import TheKidsSpace from "../components/kids/TheKidsSpace";
import TopPicks from "../components/kids/TopPicks";

const Kids = () => {
  return (
    <>
      <div className="py-2">
        <div className="pt-2 sm:pt-0  lg:py-12 md:py-8 sm:py-6 ">
          <SwiperComponent />
        </div>

        <div className=" pt-2 sm:pt-4 lg:py-12 md:py-8 sm:py-6 py-4">
          <FavoutireBrands />
        </div>
        <div className=" pt-2 sm:pt-4 lg:py-12 md:py-8 sm:py-6 py-4">
          <TopPicks />
        </div>
        <div className=" pt-2 sm:pt-4 lg:py-12 md:py-8 sm:py-6 py-4">
          <IconicBrands />
        </div>
        <div className=" pt-2 sm:pt-4 lg:py-12 md:py-8 sm:py-6 py-4">
          <FashionEssentials />
        </div>
        <div className=" pt-2 sm:pt-4 lg:py-12 md:py-8 sm:py-6 py-4">
          <ExploreMore />
        </div>
        <div className=" pt-2 sm:pt-4 lg:py-12 md:py-8 sm:py-6 py-4">
          <TheKidsSpace />
        </div>
        <div className=" pt-2 sm:pt-4 lg:py-12 md:py-8 sm:py-6 py-4">
          <BudgetBuy />
        </div>
        <div className=" pt-2 sm:pt-4 lg:py-12 md:py-8 sm:py-6 py-4">
          <ShopMoreBrands />
        </div>
        
      </div>
    </>
  );
};

export default Kids;
