import React from "react";
import { useDispatch } from "react-redux";
import { AddItem } from "../redux/cardSlice";
import { toast } from "react-toastify";

const Card = ({ name, image, id, price, type }) => {
  const dispatch = useDispatch();

  return (
    <div className="w-full bg-amber-300 rounded-2xl border-[3px] border-pink-800 overflow-hidden shadow-md">
      {/* Image */}
      <div className="w-full aspect-square overflow-hidden rounded-t-2xl">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col items-center">
        <h2 className="text-lg font-bold text-pink-800 mb-2 text-center">
          {name}
        </h2>

        <div className="flex items-center justify-between w-full mb-3">
          <span className="text-lg font-semibold text-green-700">
            ₹{price}
          </span>
          <span
            className={`text-sm px-3 py-1 rounded-full ${
              type === "veg"
                ? "bg-green-100 text-green-600"
                : "bg-red-100 text-red-600"
            }`}
          >
            {type}
          </span>
        </div>

        {/* Button */}
        <button
          className="bg-pink-800 text-white rounded-lg px-6 py-2 hover:bg-pink-600 transition-colors"
          onClick={() => {
            dispatch(AddItem({ id, name, image, price, qty: 1 }));
            toast.success(`${name} added to cart!`);
          }}
        >
          Add to Dish
        </button>
      </div>
    </div>
  );
};

export default Card;
