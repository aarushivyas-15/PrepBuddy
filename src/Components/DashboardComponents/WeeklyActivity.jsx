import React from "react";

const WeeklyActivity = () => {
  return (
    <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Weekly Activity</h2>

          <p className="text-xs text-gray-500">
            Hours studied & problems solved
          </p>
        </div>

        <span className="text-xs text-blue-400">● Hours</span>
      </div>

      {/* Graph */}
      <div className="mt-6 h-40 relative">
        <svg viewBox="0 0 500 150" className="w-full h-full">
          {/* Line */}
          <polyline
            points="10,80 90,55 170,95 250,35 330,65 410,110 490,118"
            fill="none"
            stroke="#2585ff"
            strokeWidth="2"
          />

          {/* Points */}
          <circle cx="10" cy="80" r="3" fill="#fff" />
          <circle cx="90" cy="55" r="3" fill="#fff" />
          <circle cx="170" cy="95" r="3" fill="#fff" />
          <circle cx="250" cy="35" r="3" fill="#fff" />
          <circle cx="330" cy="65" r="3" fill="#fff" />
          <circle cx="410" cy="110" r="3" fill="#fff" />
          <circle cx="490" cy="118" r="3" fill="#fff" />
        </svg>
      </div>

      {/* Days */}
      <div className="flex justify-between text-xs text-gray-500 px-2">
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
      </div>

      {/* Bottom Stats */}
      <div className="border-t border-gray-800 mt-5 pt-4 grid grid-cols-3">
        <div>
          <p className="text-xs text-gray-500">Total Hours</p>

          <p className="font-semibold">24h</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Problems Solved</p>

          <p className="font-semibold">28</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Avg / Day</p>

          <p className="font-semibold">3.4h</p>
        </div>
      </div>
    </div>
  );
};

export default WeeklyActivity;
