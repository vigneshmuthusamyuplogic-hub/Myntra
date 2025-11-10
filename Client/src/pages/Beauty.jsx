import React, { useEffect, useState } from "react";
import { Breadcrumb, Select, Checkbox, Input, Radio, Slider } from "antd";
import { StarFilled, SearchOutlined } from "@ant-design/icons";
import api from "../services/axiosInstance";
import { useLocation } from "react-router-dom";

const { Option } = Select;

const BeautyPage = () => {
  const location = useLocation();

  const [products, setProducts] = useState([]);

  const currentPath = decodeURIComponent(location.pathname.split("/").pop());

  const fetchProducts = async () => {
    try {
      const response = await api.get("/beautyproducts");

      if (currentPath !== "beauty") {
        const matchedItems = response.data.filter(
          (item) =>
            item.menu_title &&
            item.menu_title.toLowerCase() === currentPath.toLowerCase()
        );
        const transformedProducts = matchedItems.map((product) => ({
          id: product.id,
          name: product.name,
          desc: product.description,
          price: parseFloat(product.price),
          oldPrice: product.old_price ? parseFloat(product.old_price) : null,
          rating: parseFloat(product.rating),
          reviews: product.reviews,
          image: `http://localhost:8000/uploads/${product.image}`,
          is_active: product.is_active,
        }));
        setProducts(transformedProducts);
        return transformedProducts;
      }
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [location.pathname]);

  const categories = [
    "Lipstick",
    "Nail Polish",
    "Perfume",
    "Attar",
    "Hair Extension",
    "Massage Oils",
    "Face Wash and Cleanser",
    "Serum and Gel",
  ];

  const brands = [
    "Lakme",
    "Nivea",
    "Maybelline",
    "L'Oréal",
    "The Body Shop",
    "Mamaearth",
    "Plum",
    "Ponds",
  ];

  const colors = [
    { name: "White", code: "transparent" },
    { name: "Nude", code: "#F2D2B6" },
    { name: "Pink", code: "#FFC0CB" },
    { name: "Brown", code: "#8B4513" },
    { name: "Black", code: "#000000" },
    { name: "Gold", code: "#FFD700" },
    { name: "Red", code: "#FF0000" },
    { name: "Silver", code: "#C0C0C0" },
  ];

  const discountrange = [
    "10% and above",
    "20% and above",
    "30% and above",
    "40% and above",
    "50% and above",
    "60% and above",
    "70% and above",
    "80% and above",
  ];

  const [priceRange, setPriceRange] = useState([0, 10000]);

  return (
    <div className="p-6">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[{ title: "Home" }, { title: "Personal Care" }]}
        className="mb-4"
      />

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <p className="font-semibold">
          Personal Care - <span className="text-gray-500">173,412 items</span>
        </p>
        <Select defaultValue="Recommended" style={{ width: 200 }} className="">
          <Option value="recommended">Recommended</Option>
          <Option value="popularity">Popularity</Option>
          <Option value="priceLow">Price: Low to High</Option>
          <Option value="priceHigh">Price: High to Low</Option>
        </Select>
      </div>

      {/* Layout */}
      <div className="flex gap-6">
        {/* Sidebar */}
        <div className=" pr-4">
          <h3 className="text-lg font-semibold mb-3">FILTERS</h3>

          <div className="mb-4">
            <h4 className="font-medium mb-2 flex items-center justify-between">
              Gender
              <SearchOutlined className="text-gray-400" />
            </h4>

            <div className="flex flex-col gap-1">
              <Radio>Men</Radio>
              <Radio>Women</Radio>
              <Radio>Boys</Radio>
              <Radio>Girls</Radio>
            </div>
          </div>
          <hr className="border-t-2 border-gray-300 my-3" />
          <div>
            <h4 className="font-medium mb-2 flex items-center justify-between">
              Categories
              <SearchOutlined className="text-gray-400" />
            </h4>
            <div className="flex flex-col gap-1">
              {categories.map((cat, i) => (
                <Checkbox key={i}>{cat}</Checkbox>
              ))}
              <button className="text-pink-600 text-sm font-medium mt-2">
                +175 more
              </button>
            </div>
          </div>
          <hr className="border-t-2 border-gray-300 my-3" />
          <div>
            <h4 className="font-medium mb-2 flex items-center justify-between">
              Brands
              <SearchOutlined className="text-gray-400" />
            </h4>
            <div className="flex flex-col gap-1">
              {brands.map((cat, i) => (
                <Checkbox key={i}>{cat}</Checkbox>
              ))}
              <button className="text-pink-600 text-sm font-medium mt-2">
                +259 more
              </button>
            </div>
          </div>
          <hr className="border-t-2 border-gray-300 my-5" />
          <div>
            <h4 className="font-medium mb-2 flex items-center justify-between">
              Price
              <SearchOutlined className="text-gray-400" />
            </h4>

            <Slider
              range
              step={1}
              min={0}
              max={10000}
              value={priceRange}
              onChange={(value) => setPriceRange(value)}
              className="my-4 custom-pink-slider"
            />

            <p className="text-sm text-gray-600">
              ₹{priceRange[0]} - ₹{priceRange[1]}
            </p>
          </div>
          <hr className="border-t-2 border-gray-300 my-5" />
          <div>
            <h4 className="font-medium my-2 flex items-center justify-between">
              Colors
              <SearchOutlined className="text-gray-400" />
            </h4>
            <div className="flex flex-col gap-1">
              {colors.map((color, i) => (
                <Checkbox key={i}>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-4 h-4 rounded-full border border-gray-300"
                      style={{ backgroundColor: color.code }}
                    ></span>
                    {color.name}
                  </div>
                </Checkbox>
              ))}
              <button className="text-pink-600 text-sm font-medium mt-2">
                +32 more
              </button>
            </div>
          </div>

          <hr className="border-t-2 border-gray-300 my-3" />

          <div className="mb-4 mt-3">
            <h4 className="font-medium mb-2 flex items-center justify-between">
              Discound Range
              <SearchOutlined className="text-gray-400" />
            </h4>

            <div className="flex flex-col gap-1">
              {discountrange.map((cat) => (
                <Radio className="mb-1 text-shadow-gray-300" key={cat}>
                  {cat}
                </Radio>
              ))}
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 items-start">
          {products.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden hover:shadow-md transition shadow-black-100 bg-white rounded"
            >
              <img
                src={
                  currentPath !== "beauty"
                    ? item.image
                    : `http://localhost:8000/uploads/${item.image}`
                }
                alt={item.name}
                className="w-full h-28 object-cover rounded-t"
              />

              <div className="p-2">
                <div className="flex items-center gap-1 text-xs">
                  <span className="text-green-600 font-semibold">
                    {item.rating}
                  </span>
                  <StarFilled className="text-yellow-500 text-xs" />
                  <span className="text-gray-500">{item.reviews}</span>
                </div>

                <h4 className="font-semibold text-sm mt-1">{item.name}</h4>
                <p className="text-gray-600 text-xs">{item.desc}</p>

                <div className="mt-1 text-sm font-semibold">
                  Rs. {item.price}
                  {item.oldPrice && (
                    <span className="text-gray-400 line-through ml-1 text-xs">
                      Rs. {item.oldPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BeautyPage;
