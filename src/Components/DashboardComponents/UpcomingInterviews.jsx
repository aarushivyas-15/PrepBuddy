import React from "react";
import { CalendarDays } from "lucide-react";

const UpcomingInterviews = () => {
  return (
    <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5 text-white mt-3">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Upcoming Interviews</h2>

        <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">
          3
        </span>
      </div>

      {/* Interview 1 */}
      <div className="flex items-center justify-between border border-gray-800 rounded-lg p-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
            R
          </div>

          <div>
            <p className="text-sm">Razorpay</p>

            <p className="text-xs text-gray-500">
              SDE Intern · Technical Round 1
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs">Aug 5</p>

          <p className="text-xs text-gray-500">10:00 AM</p>
        </div>
      </div>

      {/* Interview 2 */}
      <div className="flex items-center justify-between border border-gray-800 rounded-lg p-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-orange-500 flex items-center justify-center">
            Z
          </div>

          <div>
            <p className="text-sm">Zomato</p>

            <p className="text-xs text-gray-500">
              Frontend Engineer · HR Round
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs">Aug 7</p>

          <p className="text-xs text-gray-500">2:30 PM</p>
        </div>
      </div>

      {/* Interview 3 */}
      <div className="flex items-center justify-between border border-gray-800 rounded-lg p-3">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-cyan-500 flex items-center justify-center">
            S
          </div>

          <div>
            <p className="text-sm">Swiggy</p>

            <p className="text-xs text-gray-500">
              Software Engineer · System Design
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs">Aug 12</p>

          <p className="text-xs text-gray-500">11:00 AM</p>
        </div>
      </div>
    </div>
  );
};

export default UpcomingInterviews;
