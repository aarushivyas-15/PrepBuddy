import React from "react";
import { Link } from "react-router-dom";
import Home from "../Pages/Home";
import Dashboard from "../Pages/Dashboard";
import FAQ from "../Pages/FAQ";
import Login from "../Pages/Login";

import logo from "./logo";
const Navbar = () => {
  return (
    <div className="main-nav flex justify-between px-4 py-2 bg-[#070d1d] text-white">
      <div className="navbar1 flex items-center gap-8">
        <img src="src\assets\logo.png" alt="PrepBuddy" className="w-23 h-13" />
        <Link
          to="/"
          element={<Home />}
          className="text-gray-300 hover:text-white transition duration-200"
        >
          Home
        </Link>
        <Link
          to="/dashboard"
          element={<Dashboard />}
          className="text-gray-300 hover:text-white transition duration-200"
        >
          Dashboard
        </Link>
        <Link
          to="/faq"
          element={<FAQ />}
          className="text-gray-300 hover:text-white transition duration-200"
        >
          FAQ
        </Link>
      </div>

      <div className="navbar2 flex items-center">
        <Link
          to="/login"
          element={<Login />}
          className="text-gray-300 hover:text-white transition duration-200 mr-4"
        >
          Login
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
