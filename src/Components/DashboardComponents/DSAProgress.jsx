import React from "react";

const DSAProgress = () => {
  return (
    <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5 text-white">
      <h2 className="text-lg font-semibold">DSA Progress</h2>

      <div className="flex justify-between mt-5 text-sm">
        <span className="text-gray-400">Solved</span>

        <span>312 / 450</span>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-gray-800 rounded-full mt-2">
        <div className="h-2 bg-blue-500 rounded-full w-[69%]"></div>
      </div>

      {/* Difficulty */}
      <div className="grid grid-cols-3 gap-2 mt-4">
        {/* Easy */}
        <div className="border border-gray-800 rounded-lg p-3 text-center">
          <p className="text-green-400 font-semibold">134</p>

          <p className="text-xs text-gray-500">Easy · 150</p>
        </div>

        {/* Medium */}
        <div className="border border-gray-800 rounded-lg p-3 text-center">
          <p className="text-yellow-400 font-semibold">142</p>

          <p className="text-xs text-gray-500">Medium · 180</p>
        </div>

        {/* Hard */}
        <div className="border border-gray-800 rounded-lg p-3 text-center">
          <p className="text-red-400 font-semibold">36</p>

          <p className="text-xs text-gray-500">Hard · 120</p>
        </div>
      </div>

      <p className="text-center text-xs text-gray-400 mt-5">View LeetCode →</p>
    </div>
  );
};

export default DSAProgress;
