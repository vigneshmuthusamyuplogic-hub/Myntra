import {   useState } from "react";
import { menuColors } from "./navData";
import { RightOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
// import api from "../../services/axiosInstance";

const DesktopMenu = ({megaMenus, menuItems}) => {
  const [hovered, setHovered] = useState(null);
  const navigate = useNavigate();

  // const data  = async () => {
  //   const menudata = await api.get("/subcategorymenu");
    
  // }
  // useEffect(() => {
  //   data();
  // }, []);


  
 

    
  return (
    <>
      <nav className="hidden xl:flex items-center relative">
        {menuItems.map((item) => (
          <div
            key={item}
            onMouseEnter={() => setHovered(item)}
            onMouseLeave={() => setHovered(null)}
          >
            <span
              onClick= {() => navigate(`/${item}`)}
              className={`z-50 uppercase text-[14px] tracking-[0.3px] font-bold  cursor-pointer px-[17px] pb-5 ${
                hovered === item ? `border-b-3 ${menuColors[item]}` : "text-[#282c3f]"
              }`}
            >
              {item === "studio" ? (
                <span className="relative inline-block">
                  {item}
                  <span className="absolute -top-[3px] -right-6 text-[#ff3f6c] text-[10px] font-bold">
                    NEW
                  </span>
                </span>
              ) : (
                item
              )}
            </span>

            {/* Studio custom submenu */}
            {item === "studio" && hovered === item && (
              <div className="absolute left-0 top-full mt-[17px] bg-white shadow-lg p-8 w-[600px] flex flex-col items-center text-center z-50">
                <img
                  src="navbar/studio.svg"
                  alt="Studio Logo"
                  className="w-20 h-auto mb-4"
                />
                <p className="text-gray-700 mb-4 text-sm">
                  Your daily inspiration for everything fashion
                </p>
                <img
                  src="navbar/studio2.png"
                  alt="Studio Feature"
                  className="w-full max-w-[500px] h-auto mb-4 rounded"
                />
                <button className="bg-transparent px-8 py-2 border border-black/60">
                  Explore Studio <RightOutlined style={{ fontSize: '12px', color: 'black' }} className="ml-2" />
                </button>
              </div>
            )}

            {/* Normal mega menu */}
            {item !== "studio" && megaMenus[item] && hovered === item && (
              <div className="absolute left-0 top-full mt-[22px] bg-white shadow-lg w-[1100px] z-48 px-8 rounded-bl-xl rounded-br-xl ">
                {/* Container: use flex-wrap to create 2 rows x 6 columns layout */}
                <div className="p-5 flex flex-wrap w-[1100px] items-start gap-6">
                  {megaMenus[item].map((category) => {
                    const hasItems = category.items && category.items.length > 0;

                    
                    if (!category.title || !hasItems) return null;

                    return (
                      <div
                        key={category.title}
                        className={`text-sm p-0 m-0 flex flex-col items-start flex-none`}
                        style={{minHeight:0}}
                      >

                        <h4 onClick={()=>navigate(`/${item}/${category.id}`)} className={`${menuColors[item]} hover:scale-105 cursor-pointer font-semibold mb-2`}>{category.title}</h4>
                        
                       
                        {hasItems && (
                          <ul className="flex flex-col gap-y-1 mt-0 p-0 m-0" style={{marginTop:0,paddingLeft:0}}>
                            {category.items.map((subItem) => (
                              <li
                                key={subItem}
                                onClick={()=>navigate(`/${subItem}`)}
                                className="text-black/65 hover:text-black hover:scale-105   cursor-pointer"
                                style={{margin:0,padding:0}}
                              >
                                {subItem}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Overlay for Mega Menu */}
      {hovered && (
        <div
          className="fixed top-[75px] left-0 right-0 bottom-0 bg-black/30 z-40"
          onClick={() => setHovered(null)}
        ></div>
      )}
    </>
  );
};

export default DesktopMenu;
