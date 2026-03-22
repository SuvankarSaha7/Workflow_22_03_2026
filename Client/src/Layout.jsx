import React from "react";
import Navbar from "./components/Navbar/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "./components/Footer/Footer";

const Layout = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 w-full">
      <Navbar />

      {/* Right side */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/*                              ↑ overflow-hidden — no page scroll */}
        <main className="flex-1 overflow-hidden py-2 mx-3">
          <Outlet />
        </main>
        {/* <Footer /> */}
      </div>
    </div>
  );
};

export default Layout;
