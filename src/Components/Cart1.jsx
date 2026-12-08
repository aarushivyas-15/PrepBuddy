import React from "react";
import { CalendarDays, BriefcaseBusiness, FileText, Flame } from "lucide-react";

const Cart1 = ({ icon, number, title, status }) => {
  return (
    <div>
      <div className="h-35 w-50 bg-[#111a2d] rounded-2xl border border-gray-700 p-7 text-white ml-1 mt-2">
        <div className="flex items-center justify-between">
          <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
            {icon}
          </div>

          <span className="text-green-400 text-xs">{status}</span>
        </div>

        <h2 className="text-2xl font-bold mt-3">{number}</h2>

        <p className="text-gray-400 text-xs mt-1">{title}</p>
      </div>
    </div>
  );
};

export default Cart1;
