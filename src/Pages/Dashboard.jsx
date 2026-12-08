import React from "react";
import InnerNavbar from "../Components/InnerNavbar";
import { CalendarDays, BriefcaseBusiness, FileText, Flame } from "lucide-react";

import Sidebar from "../Components/Sidebar";
import Cart1 from "../Components/Cart1";
import TodayTasks from "../Components/DashboardComponents/TodayTasks.jsx";
import UpcomingInterviews from "../Components/DashboardComponents/UpcomingInterviews.jsx";
import WeeklyActivity from "../Components/DashboardComponents/WeeklyActivity.jsx";
import DSAProgress from "../Components/DashboardComponents/DSAProgress.jsx";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-[#080d1a] text-white">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-[#0f172a] border-r border-gray-800 text-white p-3 flex flex-col z-50">
        <Sidebar />
      </div>

      {/* Main Dashboard */}
      <div className="ml-64 min-h-screen min-w-0 p-4">
        <InnerNavbar />

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-4">
          <Cart1
            icon={<CalendarDays size={18} className="text-blue-400" />}
            number="2/5"
            title="Today's Tasks"
            status="↑ on track"
          />

          <Cart1
            icon={<BriefcaseBusiness size={18} className="text-purple-400" />}
            number="14"
            title="Applications"
            status="↑ 3 new"
          />

          <Cart1
            icon={<FileText size={18} className="text-green-400" />}
            number="91%"
            title="Resume Score"
            status="↑ +5%"
          />

          <Cart1
            icon={<Flame size={18} className="text-orange-400" />}
            number="47d"
            title="Coding Streak"
            status="↑ active"
          />
        </div>

        {/* Dashboard Sections */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-4">
          <div className="xl:col-span-2 min-w-0">
            <TodayTasks />
          </div>

          <div className="min-w-0">
            <UpcomingInterviews />
          </div>

          <div className="xl:col-span-2 min-w-0">
            <WeeklyActivity />
          </div>

          <div className="min-w-0">
            <DSAProgress />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
