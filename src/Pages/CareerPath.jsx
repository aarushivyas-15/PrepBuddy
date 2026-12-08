import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Components/Sidebar";

import {
  Code2,
  Monitor,
  Server,
  Layers,
  BarChart3,
  Brain,
  Search,
  ArrowRight,
} from "lucide-react";

// Load saved progress for a career path
const getSavedProgress = (id, defaultProgress) => {
  const savedProgress = localStorage.getItem(`learning-progress-${id}`);

  return savedProgress !== null ? Number(savedProgress) : defaultProgress;
};

const CareerPaths = () => {
  const navigate = useNavigate();

  const [filter, setFilter] = useState("All Paths");
  const [search, setSearch] = useState("");

  const [paths, setPaths] = useState(() => [
    {
      id: 1,
      title: "Software Engineer",
      level: "Intermediate",
      description:
        "Master data structures, algorithms, system design and full-stack development to crack software engineering roles.",
      skills: ["DSA", "OOP", "DBMS", "System Design"],
      progress: getSavedProgress(1, 64),
      duration: "16 weeks",
      students: "12,480",
      salary: "₹12–28 LPA",
      icon: Code2,
    },
    {
      id: 2,
      title: "Frontend Developer",
      level: "Beginner",
      description:
        "Build modern, responsive and accessible web applications with React, TypeScript and frontend tools.",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      progress: getSavedProgress(2, 42),
      duration: "12 weeks",
      students: "8,920",
      salary: "₹8–18 LPA",
      icon: Monitor,
    },
    {
      id: 3,
      title: "Backend Developer",
      level: "Intermediate",
      description:
        "Design APIs, work with databases and build scalable backend services and server-side applications.",
      skills: ["Node.js", "Express", "PostgreSQL", "Redis"],
      progress: getSavedProgress(3, 28),
      duration: "14 weeks",
      students: "6,740",
      salary: "₹10–22 LPA",
      icon: Server,
    },
    {
      id: 4,
      title: "Full Stack Developer",
      level: "Intermediate",
      description:
        "Combine frontend and backend skills to build complete, production-ready web applications.",
      skills: ["React", "Node.js", "PostgreSQL", "TypeScript"],
      progress: getSavedProgress(4, 51),
      duration: "18 weeks",
      students: "7,530",
      salary: "₹10–24 LPA",
      icon: Layers,
    },
    {
      id: 5,
      title: "Data Scientist",
      level: "Advanced",
      description:
        "Learn statistics, Python, machine learning and data visualization to solve real-world problems.",
      skills: ["Python", "Statistics", "Pandas", "Scikit-learn"],
      progress: getSavedProgress(5, 18),
      duration: "20 weeks",
      students: "5,210",
      salary: "₹10–25 LPA",
      icon: BarChart3,
    },
    {
      id: 6,
      title: "AI Engineer",
      level: "Advanced",
      description:
        "Build and deploy AI applications using LLMs, RAG pipelines and modern machine learning tools.",
      skills: ["LLMs", "RAG", "Python", "LangChain"],
      progress: getSavedProgress(6, 0),
      duration: "16 weeks",
      students: "4,320",
      salary: "₹12–30 LPA",
      icon: Brain,
    },
  ]);

  // Refresh progress whenever saved progress changes
  useEffect(() => {
    const syncProgress = () => {
      setPaths((currentPaths) =>
        currentPaths.map((path) => ({
          ...path,
          progress: getSavedProgress(path.id, path.progress),
        })),
      );
    };

    window.addEventListener("learningProgressUpdated", syncProgress);
    window.addEventListener("focus", syncProgress);

    return () => {
      window.removeEventListener("learningProgressUpdated", syncProgress);
      window.removeEventListener("focus", syncProgress);
    };
  }, []);

  const filteredPaths = paths.filter((path) => {
    const matchesFilter = filter === "All Paths" || path.level === filter;

    const matchesSearch = path.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const openPath = (path) => {
    navigate(`/learning/${path.id}`);
  };

  return (
    <div className="min-h-screen bg-[#080d1a] text-white">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-[#0f172a] border-r border-gray-800 p-3 z-50">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="ml-64 min-h-screen min-w-0">
        {/* Top Search Bar */}
        <div className="sticky top-0 z-40 border-b border-gray-800 bg-[#080d1a] p-4">
          <div className="relative w-full max-w-sm">
            <Search size={17} className="absolute left-3 top-3 text-gray-500" />

            <input
              type="text"
              placeholder="Search paths..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#111a2d] border border-gray-800 rounded-lg py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-4 sm:p-6">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold">Career Paths</h1>

            <p className="text-sm text-gray-400 mt-2">
              Structured roadmaps for in-demand tech roles.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {["All Paths", "Beginner", "Intermediate", "Advanced"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`px-4 py-2 rounded-lg text-xs transition ${
                    filter === item
                      ? "bg-blue-600 text-white"
                      : "bg-[#111a2d] border border-gray-800 text-gray-400 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ),
            )}
          </div>

          {/* Career Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
            {filteredPaths.map((path) => (
              <CareerCard key={path.id} path={path} onContinue={openPath} />
            ))}
          </div>

          {filteredPaths.length === 0 && (
            <p className="text-gray-400 text-center py-10">
              No career paths found.
            </p>
          )}
        </div>
      </main>
    </div>
  );
};

function CareerCard({ path, onContinue }) {
  const Icon = path.icon;

  return (
    <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-4 hover:border-gray-600 transition min-w-0">
      {/* Icon and Level */}
      <div className="flex justify-between items-start">
        <div className="h-10 w-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
          <Icon size={20} className="text-blue-400" />
        </div>

        <span
          className={`text-[10px] px-2 py-1 rounded ${
            path.level === "Beginner"
              ? "text-green-400 bg-green-500/10"
              : path.level === "Intermediate"
                ? "text-yellow-400 bg-yellow-500/10"
                : "text-red-400 bg-red-500/10"
          }`}
        >
          {path.level}
        </span>
      </div>

      {/* Title */}
      <h2 className="font-semibold mt-4">{path.title}</h2>

      <p className="text-xs text-gray-400 leading-5 mt-2">{path.description}</p>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mt-3">
        {path.skills.map((skill) => (
          <span
            key={skill}
            className="text-[10px] bg-[#1b263b] text-gray-400 px-2 py-1 rounded"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Progress */}
      <div className="mt-4">
        <div className="flex justify-between gap-2 text-[11px] text-gray-400 mb-2">
          <span>{path.progress}% complete</span>
          <span>{path.duration}</span>
        </div>

        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-300"
            style={{
              width: `${Math.min(100, Math.max(0, path.progress))}%`,
            }}
          />
        </div>
      </div>

      {/* Info */}
      <div className="flex justify-between gap-2 text-[11px] text-gray-500 mt-4">
        <span>👥 {path.students}</span>
        <span className="text-gray-300">{path.salary}</span>
      </div>

      {/* Button */}
      <button
        onClick={() => onContinue(path)}
        className="w-full mt-4 border border-gray-700 hover:border-blue-500 hover:text-blue-400 py-2.5 rounded-lg text-xs flex items-center justify-center gap-2 transition"
      >
        {path.progress === 0 ? "Start Learning" : "Continue"}
        <ArrowRight size={14} />
      </button>
    </div>
  );
}

export default CareerPaths;
