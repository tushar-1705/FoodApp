import React from "react";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { DecrementQty, IncrementQty, RemoveItem } from "../redux/cardSlice";

const Card2 = ({ id, name, price, image, qty }) => {
  const dispatch = useDispatch();

  return (
    <div className="w-full flex flex-col sm:flex-row items-center sm:items-stretch justify-between gap-4 bg-white rounded-xl shadow-md p-4">
      
      {/* Left Section */}
      <div className="flex w-full sm:w-[65%] items-center gap-4">
        
        {/* Image */}
        <div className="w-[100px] h-[100px] sm:w-[120px] sm:h-[100px] overflow-hidden rounded-xl">
          <img src={image} alt={name} className="w-full h-full object-cover" />
        </div>

        {/* Name and Quantity Controls */}
        <div className="flex flex-col gap-2 justify-center w-full">
          <h3 className="text-lg sm:text-xl font-semibold text-pink-800">{name}</h3>
          
          {/* Quantity Controls */}
          <div className="flex items-center gap-2 border border-pink-600 rounded-lg w-max px-2 py-1">
            <button
              className="text-lg font-bold text-pink-800 px-2"
              onClick={() => {
                qty > 1 ? dispatch(DecrementQty(id)) : null;
              }}
            >
              -
            </button>
            <span className="text-base font-medium text-pink-800 bg-gray-100 px-3 py-1 rounded">
              {qty}
            </span>
            <button
              className="text-lg font-bold text-pink-800 px-2"
              onClick={() => {
                dispatch(IncrementQty(id));
              }}
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex flex-row sm:flex-col justify-between sm:justify-start items-center sm:items-end w-full sm:w-[30%] gap-2">
        <span className="text-base sm:text-lg font-semibold text-gray-800">₹{price}/-</span>
        <RiDeleteBin6Fill
          className="text-red-500 text-xl sm:text-2xl cursor-pointer"
          onClick={() => {
            dispatch(RemoveItem(id));
            toast.error(`${name} removed from cart!`);
          }}
        />
      </div>
    </div>
  );
};

export default Card2;
