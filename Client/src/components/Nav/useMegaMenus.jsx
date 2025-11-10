import { useEffect, useState } from "react";
import api from "../../services/axiosInstance";

export const useMegaMenus = () => {
  const [megaMenus, setMegaMenus] = useState({}); 


  const fetchMegaMenu = async () => {
    try {
      const [categoryRes, subcategoryRes, menuRes] = await Promise.all([
        api.get("/category"),
        api.get("/subcategory"),
        api.get("/subcategorymenu"),
      
      ]);
      


      const data = {
        categories: categoryRes.data,
        categoriestitle: subcategoryRes.data,
        menus: menuRes.data,
      };

      
      

      // Extract categories
      const categories = data.categories.map((cat) => ({
        id: cat.id,
        title: cat.title,
        slug: cat.slug,
      }));

      // Group subcategories by category_id
      const subcategoriesByCategory = data.categoriestitle.reduce(
        (acc, sub) => {
          // console.log("sub"  ,sub);
          // console.log("acc"  ,acc);
          
          
          const { category_id, id, title, slug } = sub;
          if (!acc[category_id]) acc[category_id] = [];
          acc[category_id].push({ id, title, slug });
          return acc;
        },
        {}
      );

      // Group menus by subcategory_id
      const menusBySubcategory = data.menus.reduce((acc, menu) => {
        const { subcategory_id, id, title, slug } = menu;
        if (!acc[subcategory_id]) acc[subcategory_id] = [];
        acc[subcategory_id].push({ id, title, slug });
        return acc;
      }, {});

      // Build final megaMenus structure
      const megaMenuData = categories.reduce((acc, category) => {
        const subcategories = subcategoriesByCategory[category.id] || [];
        acc[category.title] = subcategories.map((sub) => ({
          subcategory: sub.title,
          slug: sub.slug,
          menus: menusBySubcategory[sub.id] || [],
        }));
        return acc;
      }, {});

      const formattedMegaMenus = Object.entries(megaMenuData).reduce(
        (acc, [category, subcategories]) => {
          acc[category.toLowerCase()] = subcategories.map((sub) => ({
            title: sub.subcategory,
            items: sub.menus.map((menu) => menu.title), // assuming menu has a title
          }));
          return acc;
        },{}
      );

      setMegaMenus(formattedMegaMenus); // store in state
    } catch (error) {
      console.error("Error fetching mega menu:", error);
    }
  };

 
  

  useEffect(() => {
    fetchMegaMenu();
  }, []);

  return megaMenus; // return the state
};
