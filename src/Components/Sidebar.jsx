import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Route,
  FileText,
  ScanSearch,
  BookOpen,
  House,
  UserRound,
  ChevronRight,
} from "lucide-react";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full w-full">
      {/* Logo */}
      <div className="flex items-center gap-2 px-2 pb-5 mb-4 border-b border-gray-800">
        <img
          src="src\assets\logo.png"
          alt="PrepBuddy"
          className="w-9 h-9 object-contain"
        />

        <h2 className="text-lg font-bold text-white">prepBuddy</h2>
      </div>

      {/* Menu */}
      <div className="flex flex-col gap-2 flex-1">
        <p className="text-xs text-gray-500 px-3 mb-1">OVERVIEW</p>

        <Link
          to="/dashboard"
          className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          <LayoutDashboard size={19} />
          Dashboard
        </Link>

        <Link
          to="/careerpath"
          className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          <Route size={19} />
          Career Paths
        </Link>

        <p className="text-xs text-gray-500 px-3 mt-4 mb-1">RESUME</p>

        <Link
          to="/resumebuilder"
          className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          <FileText size={19} />
          Resume Builder
        </Link>

        <Link
          to="/atschecker"
          className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          <ScanSearch size={19} />
          ATS Analyzer
        </Link>

        <p className="text-xs text-gray-500 px-3 mt-4 mb-1">LEARNING</p>

        <Link
          to="/learningroadmap"
          className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          <BookOpen size={19} />
          Learning Roadmap
        </Link>

        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          <House size={19} />
          Home
        </Link>
      </div>

      {/* Profile at bottom */}
      <div className="pt-4 border-t border-gray-800">
        <button
          onClick={() => navigate("/profile")}
          className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition text-left"
        >
          <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center">
            <UserRound size={19} />
          </div>

          <div className="flex-1">
            <p className="text-sm font-semibold text-white">My Profile</p>
            <p className="text-xs text-gray-400">View and edit profile</p>
          </div>

          <ChevronRight size={17} className="text-gray-400" />
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
