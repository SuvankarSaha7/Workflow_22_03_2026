import React from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Itclogo from "../../img/ITC_logo.jpg";
import { BiSolidDashboard } from "react-icons/bi";
import { IoShieldCheckmark } from "react-icons/io5";
import { FiFileText, FiUsers } from "react-icons/fi";
import { FaUserCheck } from "react-icons/fa6";
import { LuWorkflow } from "react-icons/lu";

const Navbar = () => {
  const location = useLocation();
  const navitems = [
    {
      name: "Dashboard",
      icon: <BiSolidDashboard size={18} />,
      path: "/",
    },
    {
      name: "Entitlement",
      icon: <IoShieldCheckmark size={18} />,
      path: "/Entitlement",
    },
    {
      name: "Policy",
      icon: <FiFileText size={18} />,
      path: "/policy",
    },
    {
      name: "Spocs",
      icon: <FiUsers size={18} />,
      path: "/spocs",
    },
    {
      name: "Approver",
      icon: <FaUserCheck size={18} />,
      path: "/approver",
    },
    {
      name: "Workflow",
      icon: <LuWorkflow size={18} />,
      path: "/workflow",
    },
  ];

  return (
    <nav className="w-64 h-screen bg-gray-50 shadow-lg mx-2 my-4 rounded-md px-6 py-3 sticky top-0 z-50 transition-all duration-300 hover:shadow-lg ">
      {/* Left Section: Logo + Brand */}
      <div className="flex items-center space-x-4 ">
        <img
          src={Itclogo}
          alt="ITC Logo"
          className="w-10 h-auto rounded-full border border-aqua-800"
        />
      </div>

      {/* Right Section: Links */}
      <div className="flex flex-col w-full mt-10 space-y-1 text-[#57595B] font-medium text-md">
        {navitems.map((navitem, index) => {
          const isActive =
            navitem.path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(navitem.path);
          return (
            <Link
              key={index}
              to={navitem.path || "/"}

              // onClick={handleChange}
            >
              <button
                className={`px-6 py-3 ${
                  isActive
                    ? "bg-[#406093] text-white"
                    : "hover:bg-[#406093] hover:text-white"
                } rounded-lg transition-all duration-300 w-full text-left flex items-center gap-3`}
              >
                {navitem.icon}

                <span> {navitem.name}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
