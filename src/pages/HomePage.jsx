import React, { useContext } from "react";
import mainImg from "../assets/main_img.png";
import { categories } from "../Category";
import Card from "../components/Card";
import Card2 from "../components/Card2";
import { food_items } from "../food";
import { DataContext } from "../context/UserContext";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const HomePage = () => {
  const { category, setCategory, input, showCart, setShowCart } =
    useContext(DataContext);

  function filter(category) {
    const newList = food_items.filter(
      (item) => item.food_category === category
    );
    setCategory(newList);
  }

  const scrollToMenu = () => {
    document
      .getElementById("menu-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const items = useSelector((state) => state.cart);
  const subtotal = items.reduce(
    (total, item) => total + item.qty * item.price,
    0
  );
  const taxex = (subtotal * 18) / 100;
  const total = Math.floor(subtotal + taxex);

  return (
    <div className="w-full">
      {/* ✅ Hero Section */}
      {!input && (
<div className="w-screen max-w-none mt-5 flex flex-col md:flex-row lg:h-screen pt-[8%] bg-gradient-to-tl from-amber-300 via-pink-700 to-pink-900">
          {/* Left Side */}
          <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col items-center">
            <h1 className="text-3xl md:text-6xl font-extrabold text-amber-100 mb-4 text-center">
              Authentic Maharashtrian Flavors, Served Fresh
            </h1>
            <h2 className="text-lg md:text-2xl font-bold text-amber-300 mb-10 text-center">
              Delight in our authentic Veg and Non-Veg Thalis,
              <br className="hidden md:block" />
              crafted with rich Maharashtrian flavors.
            </h2>

            {/* Offer Box */}
            <div className="w-full bg-green-900 rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between text-center md:text-left hover:scale-[1.02] transition duration-500 ease-in-out hover:border-4 border-amber-300">
              <div>
                <h2 className="text-2xl md:text-4xl font-extrabold text-amber-300 drop-shadow-lg">
                  🔥 Up to 35% OFF
                </h2>
                <p className="mt-2 text-sm md:text-lg text-white">
                  On all Veg & Non-Veg Maharashtrian Thalis
                </p>
              </div>
              <button className="mt-4 md:mt-0 bg-white text-green-900 font-semibold px-6 py-3 rounded-xl transition">
                Grab Offer
              </button>
            </div>

            <button
              onClick={scrollToMenu}
              className="bg-amber-300 text-green-900 border-2 border-green-900 mt-10 hover:text-white px-10 py-3 rounded-full font-semibold"
            >
              Explore Menu
            </button>
          </div>

          {/* Right Side */}
          <div className=" hidden md:flex w-full md:w-1/2 items-center justify-center p-5">
            <img
              src={mainImg}
              alt="mainimg"
              className="h-64 md:h-[100%] object-contain"
            />
          </div>
        </div>
      )}

      {/* ✅ Menu Section */}
      <div id="menu-section" className="bg-amber-50 py-6">
        <div className="p-4 overflow-x-auto md:overflow-visible">
          <div className="flex md:flex-wrap md:justify-center gap-8 md:gap-20 w-max md:w-full">
            {categories.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center shrink-0"
              >
                <h2 className="mb-2 font-bold text-pink-800">{item.name}</h2>
                <img
                  src={item.img}
                  alt={item.name}
                  onClick={() => filter(item.name)}
                  className="w-20 h-20 md:w-28 md:h-28 object-cover rounded-full border-2 border-pink-800 hover:border-amber-300 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>

        <hr className="my-2 border-pink-300" />

        <div className="w-full  grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8 lg:px-30 mb-5 px-2 ">
          {category.map((item) => (
            <Card
              key={item.id}
              name={item.food_name}
              image={item.food_image}
              price={item.price}
              id={item.id}
              type={item.food_type}
            />
          ))}
        </div>
      </div>

      <hr />

      {/* ✅ Sidebar Cart */}
      <div
        className={`w-full md:w-[50%] h-screen fixed top-0 right-0 bg-amber-50 overflow-y-auto py-10 px-5 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          showCart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex justify-between items-center mb-8">
          <span className="text-pink-800 text-2xl font-bold">Your Cart</span>
          <span
            className="text-pink-300 hover:text-pink-800 text-2xl font-bold cursor-pointer"
            onClick={() => setShowCart(false)}
          >
            X
          </span>
        </header>

        {/* Cart Items */}
        <div className="w-full">
          {items.length > 0 ? (
            <>
              <div className="w-full flex flex-col gap-5">
                {items.map((item) => (
                  <Card2
                    key={item.id}
                    name={item.name}
                    price={item.price}
                    image={item.image}
                    id={item.id}
                    qty={item.qty}
                  />
                ))}
              </div>

              {/* Price Details */}
              <div className="w-full border-t-2 border-black mt-6 flex flex-col gap-2 p-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-lg">₹{subtotal}/-</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes</span>
                  <span className="text-lg">₹{taxex}/-</span>
                </div>
                <div className="flex justify-between font-bold mt-2">
                  <span>Total</span>
                  <span className="text-lg">₹{total}/-</span>
                </div>
                <div className="flex justify-center mt-4">
                  <button
                    className="bg-pink-800 text-white px-8 py-2 rounded-lg hover:bg-pink-600 transition"
                    onClick={() => toast.success("Order Placed")}
                  >
                    Place Your Order
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="w-full flex flex-col items-center justify-center py-10">
              <h2 className="text-xl font-bold text-pink-800">
                Your Cart is Empty
              </h2>
              <p className="text-gray-500 mt-5">
                Add some delicious dishes to your cart!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
