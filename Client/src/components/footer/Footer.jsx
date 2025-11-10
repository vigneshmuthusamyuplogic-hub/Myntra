import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="border-t border-gray-200 lg:mx-50">
      <footer className="bg-white text-gray-700 text-sm mt-10 ml-10 text-justify  ">
        <div className=" max-w-[800px]  md:max-w-[1400px]  mx-auto py-10 sm:grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {/* Online Shopping */}
          <div>
            <h3 className="font-bold text-gray-900 mb-3  uppercase text-xs tracking-wider">
              Online Shopping
            </h3>
            <ul className="space-y-1 ">
              {[
                "Men",
                "Women",
                "Kids",
                "Home",
                "Beauty",
                "Genz",
                "Gift Cards",
                "Myntra Insider",
              ].map((item, index) => (
                <li key={index} className="hover:underline cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
            <h3 className="font-bold text-gray-900 mt-5 mb-3 uppercase text-xs tracking-wider">
              Useful Links
            </h3>
            <ul className="space-y-1">
              {[
                "Blog",
                "Careers",
                "Site Map",
                "Corporate Information",
                "Whitehat",
                "Cleartrip",
                "Myntra Global",
              ].map((item, index) => (
                <li key={index} className="hover:underline cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Policies */}
          <div>
            <h3 className="font-bold text-gray-900 mb-3 uppercase  pt-6 md:pt-0  text-xs tracking-wider">
              Customer Policies
            </h3>
            <ul className="space-y-1">
              {[
                "Contact Us",
                "FAQ",
                "T&C",
                "Terms Of Use",
                "Track Orders",
                "Shipping",
                "Cancellation",
                "Returns",
                "Privacy Policy",
                "Grievance Redressal",
              ].map((item, index) => (
                <li key={index} className="hover:underline cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Experience App */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="font-bold text-gray-900 mb-3 uppercase text-xs pt-6 md:pt-0  tracking-wider">
              Experience Myntra App On Mobile
            </h3>
            <div className="flex gap-2 mb-4">
              <img
                src="/banner/googleplay.png"
                alt="Google Play"
                className="h-10"
              />
              <img
                src="/banner/appstore.png"
                alt="App Store"
                className="h-10"
              />
            </div>

            <h3 className="font-bold text-gray-900 mb-2 uppercase text-xs tracking-wider">
              Keep In Touch
            </h3>
            <div className="flex space-x-4 text-gray-600">
              <FaFacebookF className="hover:text-black cursor-pointer" />
              <FaTwitter className="hover:text-black cursor-pointer" />
              <FaYoutube className="hover:text-black cursor-pointer" />
              <FaInstagram className="hover:text-black cursor-pointer" />
            </div>
          </div>

          {/* Guarantee and Returns */}
          <div className="  lg:col-span-2 lg:ml-30 pr-10 lg:pr-0 ">
            <div className="flex items-start gap-1 mb-4 pt-6 md:pt-0 ">
              <img
                src="/banner/original.png"
                alt="100% Original"
                className="h-10"
              />
              <p className="text-sm leading-tight">
                <span className="font-bold">100% ORIGINAL</span> guarantee for
                all products at myntra.com
              </p>
            </div>

            <div className="flex items-start gap-2">
              <img src="/banner/14.png" alt="14 Days Return" className="h-10" />
              <p className="text-sm leading-tight">
                <span className="font-bold">Return within 14 days</span> of
                receiving your order
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className=" "></div>

        {/* Popular Searches */}
        <div className="lg:max-w-[1500px] mx-auto   text-xs text-gray-600">
          <h3 className="font-bold text-gray-900 uppercase text-xs tracking-wider mb-3">
            Popular Searches
          </h3>
          <p className="leading-relaxed pr-7 lg:pr-0 ">
            Makeup | Dresses For Girls | T-Shirts | Sandals | Headphones |
            Blazers For Men | Handbags | Ladies Watches | Bags | Sport Shoes |
            Reebok Shoes | Puma Shoes | Boxers | Wallets | Tops | Earrings |
            Fastrack Watches | Kurtis | Smart Watches | Titan Watches | Designer
            Blouse | Gowns | Cricket Shoes | Forever 21 | Eye Makeup | Photo
            Frames | Punjabi Suits | Bikini | Myntra Fashion Show | Lipstick |
            Saree | Watches | Dresses | Lehenga | Nike Shoes | Adidas Shoes |
            Woodland Shoes | Jewellery | Designers Sarees
          </p>
        </div>

        {/* MEN'S SHOPPING AT MYNTRA SECTION */}

        <div className="pr-10 lg:pr-0">
          <div className="py-8 text-xs  text-gray-600 leading-relaxed ">
            <div className="flex justify-between w-full  ">
              <p className="mb-2">In case of any concern, Contact Us</p>
              <p className="mb-2">
                © 2025 www.myntra.com. All rights reserved.
              </p>
              <p className="mb-6 ">A Flipkart company</p>
            </div>

            <div className="border-t border-gray-200 font-bold text-gray-900 uppercase  text-xs tracking-wider mb-3">
              <h3 className="mt-8">
                Men’s Shopping at Myntra: A Superior Experience
              </h3>
            </div>

            <p className="mb-4">
              Myntra is one of the best sites when it comes to online shopping
              for men. The finest of material, superior design and unbeatable
              style go into the making of our men’s shopping collection. Our
              range of online shopping men’s wear, accessories, footwear and
              personal care products are second to none. Compared with other
              men’s shopping sites, Myntra brings you the best price products
              which won’t hurt your pocket. With seasonal discounts on trendy
              casual wear, suits, blazers, sneakers and more, online shopping
              for men at Myntra just gets even more irresistible!
            </p>

            <div className="border-t border-gray-200 font-bold text-gray-900 uppercase  text-xs tracking-wider mb-3">
              <h3 className="mt-8">
                Online Shopping for Men: Options Unlimited
              </h3>
            </div>

            <p className="mb-4">
              At Myntra, our online shopping fashion for men collection features
              plenty of options to create multiple outfits. At our men’s online
              shop we have brought together an exhaustive range of products from
              the best men’s brands. Here is a list of must-haves from the wide
              variety of awesome products at Myntra:
            </p>

            <p className="mb-4">
              Opt for a charming yet laid-back look with cool T-shirts and
              casual shirts worn with stylish jeans, casual trousers or shorts.
              Stay sharp and sophisticated with our smart options in formal
              shirts and trousers. Look dapper when meeting your clients in our
              smooth suits. Put on trendy blazers for formal occasions. On your
              online men’s clothes shopping journey, make sure you include
              kurtas, jackets and sherwanis from our festive wear collection.
              Stay warm and comfortable in sweaters and sweatshirts. Get fit and
              ready for adventure, with our sports and active wear collection.
            </p>

            <p className="mb-4">
              Once you are done with your online men’s clothes shopping, make
              sure you pick up the right accessories to complement your look.
              Whether you are travelling to work or outside the city, our wide
              variety of bags, backpacks and luggage will ensure you are
              well-packed. Our beautiful watches and smart watches enhance your
              overall style quotient. Reach out for our sunglasses during the
              summers – let your eyes stay protected while you opt for maximum
              swag.
            </p>

            <p className="mb-4">
              Bring impeccable style to your shoe closet with our incredible
              collection of footwear for men. Look classy during formal and
              semi-formal occasions with derbies, loafers and oxfords. Stay hip
              and happening in parties with boat shoes, monks and brogues. Lead
              an active lifestyle with sneakers and running shoes. Pick up
              sandals, floaters and flip-flops for a trip to the beach. We also
              host socks in our men’s online shopping collection.
            </p>

            <p className="mb-4">
              Make sure you check out fun printed men’s T-shirts featuring your
              favourite characters from DC Comics and Marvel studios. Fly high
              with Superman, battle the bad guys with Batman, or get trendy in
              lightning-speed with a Flash T-shirt. Grab our cool Marvel
              Avengers T-shirts and stay powered up with Iron Man or Thor!
            </p>

            <p>
              Our online shopping fashion for men’s collection includes even
              more amazing merchandise such as innerwear, sleepwear, track
              pants, personal care, wallets, belts and other fashion
              accessories.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
