import { useState } from "react";
import { Button } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import {  profileItems } from "./navData";
import MobileMenu from "./MobileMenu";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import ProfileItems from "./ProfileItems";
import DesktopMenu from "./DesktopMenu";
import { useMegaMenus } from "./useMegaMenus";


const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const megaMenus = useMegaMenus();


  

  
  const menuItems = Object.keys(megaMenus);

  return (
    <header className="sticky top-0 z-999 bg-white">
      <div className="px-4  py-4 pt-[18px] pb-3">
        <div className="max-w-[1710px] mx-auto flex items-center justify-between gap-2 relative">          
            
            {/* Hamburger (mobile) */}
            <div className="xl:hidden">
              <Button
              
              size="large"
                type="text"
                icon={<MenuOutlined />}
                onClick={() => setDrawerOpen(true)}
              />
            </div>

          <div className="flex items-center gap-16 flex-1">
            {/* Logo */}
            <Logo />

            {/* Desktop Menu */}
            <DesktopMenu 
             megaMenus={megaMenus}
             menuItems={menuItems}
             />
          </div>

          {/* SearchBar */}
          <div className="hidden xl:flex flex-1 justify-center">
            <SearchBar className="max-w-[400px] w-full" />
          </div>

          {/* Desktop Profile Items */}
          <div className="hidden xl:flex">
            <ProfileItems profileItems={profileItems} />
          </div>

          {/* Mobile Profile Items */}
          <div className="flex xl:hidden">
            <ProfileItems profileItems={profileItems} isMobile={true} />
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <MobileMenu 
      drawerOpen={drawerOpen}
       setDrawerOpen={setDrawerOpen}
       megaMenus={megaMenus}
        profileItems={profileItems}
             menuItems={menuItems}

      />
    </header>
  );
};

export default Navbar;
