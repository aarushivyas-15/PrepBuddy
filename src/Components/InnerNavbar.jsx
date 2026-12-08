import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Bell, UserRound, Flame, Sun, ChevronDown } from "lucide-react";

const InnerNavbar = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  return (
    <div className="w-full min-w-0 flex flex-wrap items-center justify-between gap-3 bg-[#0f172a] border border-gray-800 rounded-xl px-4 py-3 text-white">
      {/* Search */}
      <div className="flex items-center gap-2 bg-[#111a2d] border border-gray-800 rounded-xl px-3 py-2 w-full sm:w-72">
        <Search size={18} className="text-gray-400 shrink-0" />

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full min-w-0 bg-transparent text-sm text-white placeholder-gray-400 outline-none"
        />

        <span className="text-xs text-gray-500 border border-gray-700 rounded px-1.5 py-1">
          /
        </span>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Coding streak */}
        <div className="flex items-center gap-2 border border-gray-800 rounded-xl px-3 py-2">
          <Flame size={17} className="text-yellow-400" />
          <span className="text-xs sm:text-sm text-yellow-400 whitespace-nowrap">
            47 day streak
          </span>
        </div>

        {/* Notifications */}
        <button
          type="button"
          title="Notifications"
          className="relative p-2.5 rounded-xl border border-gray-800 hover:bg-gray-800 transition"
        >
          <Bell size={18} className="text-gray-300" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* Profile */}
        <button
          type="button"
          onClick={() => navigate("/profile")}
          title="My Profile"
          className="flex items-center gap-2 hover:bg-gray-800 rounded-xl p-1.5 transition"
        >
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-semibold">
            A
          </div>

          <ChevronDown size={15} className="text-gray-400 hidden sm:block" />
        </button>
      </div>
    </div>
  );
};

export default InnerNavbar;
