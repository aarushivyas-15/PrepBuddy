import Navbar from "./Components/Navbar";
import "./App.css";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import ATSChecker from "./Pages/ATSChecker";
import ResumeBuilder from "./Pages/ResumeBuilder";
import FAQ from "./Pages/FAQ";
import CareerPath from "./Pages/CareerPath";
import LearningRoadmap from "./Pages/LearningRoadmap";
import LearningModule from "./Pages/LearningModule";
import CreateAccount from "./Pages/CreateAccount";
import { Route, Routes } from "react-router-dom";
import Profile from "./Pages/Pages";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/resumebuilder" element={<ResumeBuilder />} />
        <Route path="/atschecker" element={<ATSChecker />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/careerpath" element={<CareerPath />} />
        <Route path="/learningroadmap" element={<LearningRoadmap />} />
        <Route path="/learning/:id" element={<LearningModule />} />
        <Route path="/createaccount" element={<CreateAccount />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  );
}

export default App;
