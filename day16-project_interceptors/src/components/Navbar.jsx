import React, { useContext } from "react";
import { Navigate, NavLink, useLocation } from "react-router";
import { AuthContext } from "../context/MyContext";
import { toast } from "react-toastify";

const Navbar = () => {
    
  const {setLoggedInUser} = useContext(AuthContext)

  return (
    <div className="border-r p-1 border-gray-600 flex flex-col justify-between h-full">
      <div className="flex flex-col gap-10">
        <h1 className="font-semibold text-3xl">E-Comm</h1>

      <div className="flex flex-col gap-6 pl-4 ">
        <NavLink className={({isActive})=> isActive? "text-red-500 font-semibold border-b border-gray-700":"text-black border-b border-gray-700"}
         to={"/main"} end>
          Home
        </NavLink>
        <NavLink className={({isActive})=> isActive? "text-red-500 font-semibold border-b border-gray-700":"text-black border-b border-gray-700"} to={"/main/users"}>
          Users
        </NavLink>
        <NavLink className={({isActive})=> isActive? "text-red-500 font-semibold border-b border-gray-700":"text-black border-b border-gray-700"} to={"/main/products"}>
          Products
        </NavLink>
      </div>
      </div>

      <button onClick={()=>{
        localStorage.removeItem('loggedInUser')
        toast.warn("User logged out")
        setLoggedInUser(null)
        
      }} className="text-white bg-red-600 py-3">Logout</button>
    </div>
  );
};

export default Navbar;
