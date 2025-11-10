import { Drawer, Collapse } from "antd";
import { SearchOutlined } from "@ant-design/icons";


const MobileMenu = ({ drawerOpen, setDrawerOpen, megaMenus, menuItems }) => {
  
  const extraMenuItems = ["myntra mall", "myntra insider", "gift cards", "contact us", "FAQs", "legal"]

  return (
    <>
      {/* Mobile Search */}
      <div className="block xl:hidden pb-2 px-4 sm:px-6 md:px-8">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#696e79]">
            <SearchOutlined />
          </div>
          <input
            type="text"
            placeholder="Search for products, brands and more"
            className="w-full pl-12 pr-4 py-2 bg-gray-100 border-0 rounded-sm focus:outline-none focus:ring-1 focus:ring-gray-200 text-sm placeholder:text-black/60"
          />
        </div>
      </div>

      {/* Drawer */}
      <Drawer
        closable={false}
        placement="left"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        width="240px"
        className="xl:hidden z-9999"
        styles={{
          header: { padding: 0, textAlign: "right" },
          body: { padding: "0rem" },
          wrapper: {
            borderTopRightRadius: "12px",
            borderBottomRightRadius: "12px"
          }
        }}
      >
        <div className="sticky">
          <img src="navbar/navAd.webp" alt="" />
        </div>
        
        <Collapse 
          accordion 
          bordered={false}
          items={menuItems.map((item) => ({
            key: item,
            label: (
              <span className="capitalize text-sm font-semibold relative">
                {item}
              </span>
            ),
            children: megaMenus[item] ? (
              <Collapse
                accordion
                bordered={false}
                items={megaMenus[item].map((category, index) => ({
                  key: `${item}-${category.title}-${index}`,
                  label: (
                    <h4 className="font-semibold text-sm">
                      {category.title}
                    </h4>
                  ),
                  children: (
                    <ul className="pl-10 flex flex-col gap-1">
                      {category.items.map((subItem) => (
                        <li
                          key={subItem}
                          className="text-black/80 py-2 text-sm cursor-pointer hover:text-pink-500"
                        >
                          {subItem}
                        </li>
                      ))}
                    </ul>
                  )
                }))}
              />
            ) : (
              <p className="text-gray-700 text-sm">No items</p>
            )
          }))}
        />

        <div className="extraMenuItems ml-10">
          {extraMenuItems.map((item) => (
            <div key={item} className="py-3 border-b border-gray-200">
              <span className="capitalize text-sm font-semibold border-none">
                {item}
              </span>
            </div>
          ))}
        </div>
        
        <div className="bg-linear-to-r from-white to-yellow-100">
          <img src="navbar/navAd2.png" alt="" />
        </div>
      </Drawer>
    </>
  );
};

export default MobileMenu;
