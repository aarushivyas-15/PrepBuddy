import { useState } from "react";
import Sidebar from "../Components/Sidebar";

import {
  Code2,
  CheckCircle,
  Circle,
  Lock,
  Clock3,
  BookOpen,
  HelpCircle,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

const LearningRoadmap = () => {
  const [selectedPath, setSelectedPath] = useState("Software Engineer");

  const [modules, setModules] = useState([
    {
      id: 1,
      title: "Programming Fundamentals",
      topics: "C++, Java, Python basics, OOP, memory model",
      duration: "2 weeks",
      lessons: 18,
      questions: 45,
      status: "completed",
      progress: 100,
      tags: ["C++", "OOP"],
    },
    {
      id: 2,
      title: "Data Structures",
      topics: "Arrays, Linked Lists, Stacks, Queues, Trees, Graphs",
      duration: "4 weeks",
      lessons: 32,
      questions: 120,
      status: "completed",
      progress: 100,
      tags: ["DSA"],
    },
    {
      id: 3,
      title: "Algorithms Deep Dive",
      topics: "Sorting, Searching, DP, Greedy, Backtracking",
      duration: "4 weeks",
      lessons: 28,
      questions: 95,
      status: "in-progress",
      progress: 45,
      tags: ["Algorithms", "DP"],
    },
    {
      id: 4,
      title: "DBMS & SQL",
      topics: "Relational model, normalization, SQL, transactions",
      duration: "2 weeks",
      lessons: 16,
      questions: 40,
      status: "available",
      progress: 0,
      tags: ["SQL", "DBMS"],
    },
    {
      id: 5,
      title: "System Design Basics",
      topics: "Scalability, load balancing, caching, databases",
      duration: "3 weeks",
      lessons: 22,
      questions: 30,
      status: "locked",
      progress: 0,
      tags: ["System Design"],
    },
    {
      id: 6,
      title: "Operating Systems",
      topics: "Processes, threads, scheduling, memory management",
      duration: "2 weeks",
      lessons: 20,
      questions: 35,
      status: "locked",
      progress: 0,
      tags: ["OS"],
    },
    {
      id: 7,
      title: "Computer Networks",
      topics: "HTTP, TCP/IP, DNS, APIs and network security",
      duration: "2 weeks",
      lessons: 18,
      questions: 35,
      status: "locked",
      progress: 0,
      tags: ["Networking"],
    },
    {
      id: 8,
      title: "Interview Preparation",
      topics: "Coding practice, CS fundamentals and mock interviews",
      duration: "3 weeks",
      lessons: 20,
      questions: 50,
      status: "locked",
      progress: 0,
      tags: ["Interview"],
    },
  ]);

  const paths = [
    "Software Engineer",
    "Frontend Developer",
    "Backend Developer",
    "Data Scientist",
  ];

  const completedModules = modules.filter(
    (module) => module.status === "completed",
  ).length;

  const totalLessons = modules.reduce(
    (total, module) => total + module.lessons,
    0,
  );

  const completedLessons = modules.reduce(
    (total, module) =>
      total + Math.round((module.lessons * module.progress) / 100),
    0,
  );

  const overallProgress = Math.round((completedLessons / totalLessons) * 100);

  const handleContinue = (id) => {
    const updatedModules = modules.map((module) => {
      if (module.id === id) {
        const newProgress = Math.min(module.progress + 20, 100);

        return {
          ...module,
          progress: newProgress,
          status: newProgress === 100 ? "completed" : "in-progress",
        };
      }

      return module;
    });

    // Unlock the next module after completing the current one
    const currentIndex = updatedModules.findIndex((module) => module.id === id);

    if (
      currentIndex !== -1 &&
      updatedModules[currentIndex].progress === 100 &&
      updatedModules[currentIndex + 1]
    ) {
      if (updatedModules[currentIndex + 1].status === "locked") {
        updatedModules[currentIndex + 1].status = "available";
      }
    }

    setModules(updatedModules);
  };

  return (
    <div className="min-h-screen bg-[#080d1a] text-white">
      {/* SIDEBAR */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-[#0f172a] border-r border-gray-800 p-3 z-50">
        <Sidebar />
      </div>

      {/* MAIN CONTENT */}
      <main className="ml-64 min-h-screen min-w-0">
        {/* TOP BAR */}
        <div className="h-14 border-b border-gray-800 bg-[#0b1222] flex items-center px-6">
          <div className="text-sm text-gray-400">Learning Roadmap</div>
        </div>

        <div className="max-w-6xl mx-auto p-4 sm:p-6">
          {/* HEADER */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <h1 className="text-2xl font-bold">Learning Roadmap</h1>

              <p className="text-sm text-gray-400 mt-1">
                Your step-by-step journey through the {selectedPath} path.
              </p>
            </div>

            {/* SWITCH PATH */}
            <select
              value={selectedPath}
              onChange={(e) => setSelectedPath(e.target.value)}
              className="bg-[#111a2d] border border-gray-700 text-white px-4 py-2 rounded-lg text-sm outline-none cursor-pointer"
            >
              {paths.map((path) => (
                <option key={path} value={path}>
                  {path}
                </option>
              ))}
            </select>
          </div>

          {/* TOP SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
            {/* PROGRESS CARD */}
            <div className="lg:col-span-2 bg-[#111a2d] rounded-xl border border-gray-800 p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="h-12 w-12 shrink-0 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Code2 size={24} className="text-blue-400" />
                  </div>

                  <div className="min-w-0">
                    <h2 className="font-semibold text-lg">{selectedPath}</h2>

                    <p className="text-xs text-gray-400">
                      {completedModules} of {modules.length} modules completed
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-3xl font-bold text-white">
                    {overallProgress}%
                  </p>

                  <p className="text-xs text-gray-500">complete</p>
                </div>
              </div>

              {/* PROGRESS BAR */}
              <div className="mt-5">
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all duration-500"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* PATH OVERVIEW */}
            <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
              <h2 className="font-semibold mb-4">Path Overview</h2>

              <InfoRow label="Difficulty" value="Intermediate" />
              <InfoRow label="Total Duration" value="20 weeks" />
              <InfoRow label="Modules" value={modules.length} />
              <InfoRow label="Total Lessons" value={totalLessons} />
              <InfoRow label="Questions" value="450+" />
            </div>
          </div>

          {/* ROADMAP + RIGHT SIDE */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* MODULE LIST */}
            <div className="lg:col-span-2 min-w-0">
              <div className="relative">
                {/* VERTICAL LINE */}
                <div className="absolute left-[14px] top-5 bottom-5 w-px bg-gray-700" />

                {modules.map((module) => (
                  <ModuleCard
                    key={module.id}
                    module={module}
                    onContinue={handleContinue}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="min-w-0 space-y-5">
              {/* TIMELINE */}
              <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
                <h2 className="font-semibold mb-4">Estimated Timeline</h2>

                {modules.slice(0, 5).map((module) => (
                  <div
                    key={module.id}
                    className="flex items-center justify-between gap-3 py-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          module.status === "completed"
                            ? "bg-green-500"
                            : module.status === "in-progress"
                              ? "bg-blue-500"
                              : "bg-gray-600"
                        }`}
                      />

                      <span className="text-xs text-gray-300">
                        {module.title}
                      </span>
                    </div>

                    <span className="text-xs text-gray-500 shrink-0">
                      {module.duration}
                    </span>
                  </div>
                ))}

                <p className="text-xs text-gray-500 mt-2">
                  + {modules.length - 5} more modules
                </p>
              </div>

              {/* TIP */}
              <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
                <Lightbulb size={24} className="text-cyan-400 mb-3" />

                <h2 className="font-semibold">Pro Tip</h2>

                <p className="text-xs text-gray-400 leading-5 mt-2">
                  Complete the modules in order. Each topic builds on the
                  previous one, so taking short notes while learning can make
                  revision much easier.
                </p>
              </div>

              {/* PROGRESS */}
              <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
                <h2 className="font-semibold mb-4">Your Progress</h2>

                <div className="flex items-center gap-3 mb-4">
                  <BookOpen size={18} className="text-blue-400" />

                  <div>
                    <p className="text-sm">Lessons completed</p>

                    <p className="text-xs text-gray-500">
                      {completedLessons} / {totalLessons}
                    </p>
                  </div>
                </div>

                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

/* MODULE CARD */
function ModuleCard({ module, onContinue }) {
  const isCompleted = module.status === "completed";
  const isProgress = module.status === "in-progress";
  const isLocked = module.status === "locked";

  return (
    <div className="relative flex gap-4 mb-4">
      {/* STATUS ICON */}
      <div className="relative z-10 shrink-0">
        <div
          className={`h-8 w-8 rounded-lg flex items-center justify-center border ${
            isCompleted
              ? "bg-green-500/20 border-green-500 text-green-400"
              : isProgress
                ? "bg-blue-500/20 border-blue-500 text-blue-400"
                : isLocked
                  ? "bg-gray-800 border-gray-700 text-gray-500"
                  : "bg-yellow-500/20 border-yellow-500 text-yellow-400"
          }`}
        >
          {isCompleted ? (
            <CheckCircle size={17} />
          ) : isLocked ? (
            <Lock size={15} />
          ) : (
            <Circle size={15} />
          )}
        </div>
      </div>

      {/* CARD */}
      <div
        className={`flex-1 min-w-0 bg-[#111a2d] border border-gray-800 rounded-xl p-4 ${
          isLocked ? "opacity-50" : ""
        }`}
      >
        {/* TOP */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-gray-500">Module {module.id}</span>

              <StatusBadge status={module.status} />
            </div>

            <h2 className="font-semibold mt-2">{module.title}</h2>

            <p className="text-xs text-gray-400 mt-1">{module.topics}</p>
          </div>

          <div className="flex items-center gap-1 text-xs text-gray-500 shrink-0">
            <Clock3 size={13} />
            {module.duration}
          </div>
        </div>

        {/* TAGS */}
        <div className="flex gap-2 mt-3 flex-wrap">
          {module.tags.map((tag) => (
            <span
              key={tag}
              className="bg-[#1b263b] text-gray-400 px-2 py-1 rounded text-[11px]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* BOTTOM */}
        <div className="flex items-center justify-between gap-3 mt-4">
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <BookOpen size={13} />
              {module.lessons}
            </span>

            <span className="flex items-center gap-1">
              <HelpCircle size={13} />
              {module.questions}
            </span>
          </div>

          {!isLocked && (
            <button
              onClick={() => onContinue(module.id)}
              className="flex items-center gap-1 border border-gray-700 hover:border-blue-500 hover:text-blue-400 px-3 py-1.5 rounded-lg text-xs transition"
            >
              {isCompleted ? "Review" : "Continue"}
              <ArrowRight size={14} />
            </button>
          )}
        </div>

        {/* PROGRESS */}
        {isProgress && (
          <div className="mt-4">
            <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all"
                style={{ width: `${module.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* STATUS BADGE */
function StatusBadge({ status }) {
  if (status === "completed") {
    return (
      <span className="text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded">
        ● completed
      </span>
    );
  }

  if (status === "in-progress") {
    return (
      <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
        ● in progress
      </span>
    );
  }

  if (status === "available") {
    return (
      <span className="text-[10px] text-yellow-400 bg-yellow-500/10 px-2 py-0.5 rounded">
        ● available
      </span>
    );
  }

  return (
    <span className="text-[10px] text-gray-500 bg-gray-500/10 px-2 py-0.5 rounded">
      ● locked
    </span>
  );
}

/* INFO ROW */
function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-xs text-gray-500">{label}</span>

      <span className="text-xs text-gray-200 font-medium">{value}</span>
    </div>
  );
}

export default LearningRoadmap;
