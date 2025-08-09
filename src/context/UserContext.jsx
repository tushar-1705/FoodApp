import React, { createContext, useState } from "react";
import { food_items } from "../food";

// Create context
export const DataContext = createContext();

// Provider component
const UserContext = ({ children }) => {
  let[input,setInput]=useState("")
  let [category , setCategory] = useState(food_items)
  let[showCart, setShowCart] = useState(false)


  let data ={
    input,
    setInput,
    category,
    setCategory,
    showCart, 
    setShowCart
  }
  return (
    <DataContext.Provider value={data} >
      {children}
    </DataContext.Provider>
  );
};

export default UserContext;
