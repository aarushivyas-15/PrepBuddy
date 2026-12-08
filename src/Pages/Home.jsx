import React from "react";
import Navbar from "../Components/Navbar";
import HomeImage from "../assets/HomeImage.png";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../Components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#050a18]">
      <Navbar />

      <div className="flex items-center justify-between px-10 ">
        <div className="w-1/2">
          <h1 className="font-bold text-6xl leading-16 px-1 py-1.5 text-white">
            Everything You
          </h1>

          <h1 className="font-bold text-6xl leading-16 px-1 py-1.5 text-white">
            Need to Land Your
          </h1>

          <h1 className="font-bold text-6xl px-1 py-1.5 bg-gradient-to-r from-blue-800 to-violet-400 bg-clip-text text-transparent">
            Dream Tech Job.
          </h1>
          <div className="homebutton flex gap-4 mt-6">
            <Link to="createaccount">
              {" "}
              <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-5 py-2.5 flex items-center gap-2 shadow-lg transition">
                Start Free
                <ArrowRight size={18} />
              </button>
            </Link>
            <Link to="/dashboard">
              <button className="border border-gray-600 hover:border-white text-gray-300 hover:text-white rounded-lg px-5 py-2.5 flex items-center gap-2 transition">
                Explore Features
              </button>
            </Link>
          </div>
        </div>

        <div className="w-1/2 mt-15 flex justify-center">
          <img
            src={HomeImage}
            alt="CareerOS Dashboard"
            className="w-[90%] max-w-xl"
          />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
