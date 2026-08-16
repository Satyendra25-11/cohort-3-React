import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-2">
        <h1>Logo</h1>
      <div className="flex gap-7 items-center p-2">
        <NavLink to={"/"}> Home</NavLink>
        <NavLink to={"/about"}> About</NavLink>
        <NavLink to={"/contact"}>Contact</NavLink>
      </div>
      <button>Login</button>
    </div>
  );
};

export default Navbar;
