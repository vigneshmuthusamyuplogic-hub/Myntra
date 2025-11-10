import { SearchOutlined } from "@ant-design/icons";

const SearchBar = ({ className }) => {
  return (
    <div className={className}>
       <div className="relative ">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#696e79] ">
                <SearchOutlined className="" />
              </div>
              <input
                type="text"
                placeholder="Search for products, brands and more"
                className="w-full pl-12 pr-4 py-2 bg-gray-100 border-0 rounded-sm focus:outline-none focus:ring-1 focus:ring-gray-200 text-sm placeholder:text-black/60"
              />
            </div>
    </div>  
  );
};

export default SearchBar;
