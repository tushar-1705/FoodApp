import React, { useContext, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { IoMdCart } from "react-icons/io";
import { DataContext } from "../context/UserContext";
import { food_items } from "../food";
import { useSelector } from "react-redux";

const Navbar = () => {
  let { input, setInput, category, setCategory, showCart, setShowCart } =
    useContext(DataContext);

  useEffect(() => {
    let newList = food_items.filter((item) =>
      item.food_name.toLowerCase().includes(input.toLowerCase())
    );
    setCategory(newList);
  }, [input]);

  let items = useSelector((state) => state.cart);

  return (
    <div className="fixed top-0 left-0 z-50 w-full bg-amber-300 px-4 py-2 shadow-md ">
      <div className="flex justify-around items-center w-full">
         
        {/* Logo & Name - Left Side */}
        <div className="flex items-center">
          <h1 className="text-pink-800 text-2xl sm:text-3xl md:text-4xl font-bold tracking-wide">
            <img src="https://static.vecteezy.com/system/resources/previews/026/189/458/non_2x/chef-mascot-logo-with-crosshand-vector.jpg" alt="" height={50} width={50} style={{borderRadius:50}}/>
          </h1>
          <div className="flex flex-col px-2">
            <span className="text-pink-800 text-sm sm:text-base md:text-lg font-semibold">
              MAHARASHTRIAN
            </span>
            <span className="text-pink-800 text-base sm:text-lg md:text-xl font-bold">
              RASOI
            </span>
          </div>
        </div>

        {/* Search bar - Only on md and up */}
        <form
          className="hidden md:flex w-[40%] h-[50px] bg-white items-center px-6 gap-4 rounded-tl-2xl rounded-br-2xl"
          onSubmit={(e) => e.preventDefault()}
        >
          <FaSearch className="text-[20px]" />
          <input
            type="text"
            placeholder="Search your favourite dish"
            className="w-full outline-none"
            onChange={(e) => setInput(e.target.value)}
            value={input}
          />
        </form>

        {/* Cart - Right Side */}
        <div className="relative">
          <IoMdCart
            className="text-pink-800 text-3xl sm:text-4xl cursor-pointer"
            onClick={() => setShowCart(true)}
          />
          <span className="absolute -top-2 -right-2 bg-pink-800 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {items.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
