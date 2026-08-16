import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <div className="p-2 h-screen overflow-auto grid grid-cols-[1fr_7fr]">
      <Navbar />
      <div className="p-2 overflow-auto h-full">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
