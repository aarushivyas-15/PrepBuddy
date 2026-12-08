import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Play,
  FileText,
  CheckCircle,
  Clock,
  ExternalLink,
  BookOpen,
} from "lucide-react";

const learningContent = {
  1: {
    title: "Programming Fundamentals",
    description: "Learn the core building blocks used in almost every program.",
    videoId: "vLnPwxZdW4Y",
    videoLabel: "C++ Tutorial for Beginners — Programming with Mosh",
    topics: [
      {
        heading: "What is programming?",
        text: "Programming means giving a computer a set of clear instructions to perform a task. A program usually takes input, processes it, and produces output.",
      },
      {
        heading: "Variables and data types",
        text: "Variables store values. Common types include integers for whole numbers, floating-point numbers for decimals, strings for text, and booleans for true/false values.",
      },
      {
        heading: "Conditions and loops",
        text: "if/else statements let a program make decisions. Loops repeat instructions while a condition is true or for each item in a collection.",
      },
      {
        heading: "Functions",
        text: "A function groups reusable instructions. It can accept parameters and return a result, helping keep code organized and easier to test.",
      },
      {
        heading: "Object-oriented programming",
        text: "OOP organizes code around classes and objects. Important concepts include encapsulation, inheritance, abstraction, and polymorphism.",
      },
      {
        heading: "Practice",
        text: "Write a program that takes two numbers and prints their sum. Then try an even/odd checker, a multiplication table, and a function that returns the largest of two numbers.",
      },
    ],
  },
  2: {
    title: "Data Structures",
    description: "Understand how data is organized and accessed efficiently.",
    videoId: "B31LgI4Y4DQ",
    videoLabel: "Data Structures — Full Course Using C and C++ (freeCodeCamp)",
    topics: [
      {
        heading: "What is a data structure?",
        text: "A data structure is a way to organize data so operations such as searching, inserting, deleting, and updating can be performed effectively.",
      },
      {
        heading: "Arrays and linked lists",
        text: "Arrays store elements in indexed positions. Linked lists store nodes connected through links; inserting or removing nodes can be convenient when the relevant position is known.",
      },
      {
        heading: "Stacks and queues",
        text: "A stack follows LIFO: last in, first out. A queue follows FIFO: first in, first out. They are useful for undo operations, scheduling, and breadth-first search.",
      },
      {
        heading: "Trees and graphs",
        text: "Trees represent hierarchical relationships. Graphs represent vertices connected by edges and can model maps, networks, and relationships.",
      },
      {
        heading: "Choosing a structure",
        text: "Choose a data structure based on the operations you need most often, memory constraints, and the expected size of the data.",
      },
      {
        heading: "Practice",
        text: "Implement stack push/pop operations, reverse an array, and draw a small binary tree with its preorder, inorder, and postorder traversals.",
      },
    ],
  },
  3: {
    title: "Algorithms Deep Dive",
    description:
      "Explore searching, sorting, complexity, and problem-solving patterns.",
    videoId: "8hly31xKli0",
    videoLabel: "Algorithms and Data Structures Tutorial — freeCodeCamp",
    topics: [
      {
        heading: "What is an algorithm?",
        text: "An algorithm is a finite sequence of steps used to solve a problem or complete a computation.",
      },
      {
        heading: "Time and space complexity",
        text: "Big O describes how resource usage grows with input size. O(1) is constant, O(log n) is logarithmic, O(n) is linear, and O(n²) is quadratic growth.",
      },
      {
        heading: "Searching",
        text: "Linear search checks items one by one. Binary search repeatedly halves a sorted search range and runs in O(log n) time.",
      },
      {
        heading: "Sorting",
        text: "Sorting puts data in order. Common algorithms include bubble sort, insertion sort, merge sort, and quicksort, with different time and space trade-offs.",
      },
      {
        heading: "Problem-solving approach",
        text: "Understand the input and output, write a simple example, consider edge cases, create a straightforward solution, then optimize and test it.",
      },
      {
        heading: "Practice",
        text: "Trace binary search on a sorted array and compare its number of checks with linear search. Then solve a simple sorting problem.",
      },
    ],
  },
  4: {
    title: "DBMS & SQL",
    description:
      "Learn database concepts, relational tables, SQL, and transactions.",
    videoId: "kBdlM6hNDAE",
    videoLabel: "DBMS introduction and lessons — Gate Smashers",
    topics: [
      {
        heading: "What is a DBMS?",
        text: "A Database Management System helps store, organize, retrieve, and update data. A relational database stores data in tables containing rows and columns.",
      },
      {
        heading: "Keys and relationships",
        text: "A primary key uniquely identifies a row. A foreign key refers to a key in another table and helps represent relationships between tables.",
      },
      {
        heading: "Basic SQL",
        text: "SELECT retrieves data, INSERT adds rows, UPDATE modifies rows, and DELETE removes rows. Use WHERE to filter the rows affected by a query.",
      },
      {
        heading: "Normalization",
        text: "Normalization organizes tables to reduce duplicate data and avoid update anomalies. Common forms studied in DBMS include 1NF, 2NF, and 3NF.",
      },
      {
        heading: "Transactions and ACID",
        text: "A transaction is a logical unit of work. ACID stands for Atomicity, Consistency, Isolation, and Durability.",
      },
      {
        heading: "Practice",
        text: "Design Student and Course tables, identify their primary keys, and write SELECT queries with WHERE and ORDER BY.",
      },
    ],
  },
  5: {
    title: "System Design Basics",
    description:
      "Learn the building blocks used to design scalable applications.",
    videoId: "F2FmTdLtb_4",
    videoLabel: "System Design fundamentals",
    topics: [
      {
        heading: "What is system design?",
        text: "System design describes how application components work together to meet functional and non-functional requirements such as reliability, performance, and maintainability.",
      },
      {
        heading: "Client and server",
        text: "A client sends requests and a server processes them. An API defines how those components exchange information.",
      },
      {
        heading: "Load balancing and caching",
        text: "A load balancer distributes requests across servers. A cache stores frequently used data so future requests can be served faster.",
      },
      {
        heading: "Databases and scaling",
        text: "Vertical scaling adds resources to one machine. Horizontal scaling adds machines. The right approach depends on traffic, consistency, cost, and operational complexity.",
      },
      {
        heading: "Practice",
        text: "Sketch a simple URL-shortener service showing the client, API server, database, and cache. Explain what each component does.",
      },
    ],
  },
  6: {
    title: "Operating Systems",
    description:
      "Understand processes, CPU scheduling, memory, and synchronization.",
    videoId: "26QPDBe-NB8",
    videoLabel: "Operating Systems Course for Beginners",
    topics: [
      {
        heading: "What is an operating system?",
        text: "An operating system manages hardware resources and provides services for applications. Examples include Windows, Linux, macOS, and Android.",
      },
      {
        heading: "Processes and threads",
        text: "A process is a running program with its own resources. Threads are execution paths within a process that can share process resources.",
      },
      {
        heading: "CPU scheduling",
        text: "Scheduling decides which ready process runs next. Common algorithms include FCFS, SJF, Priority Scheduling, and Round Robin.",
      },
      {
        heading: "Memory management",
        text: "The OS allocates memory to programs. Virtual memory gives processes an abstraction of memory and uses techniques such as paging.",
      },
      {
        heading: "Deadlocks and synchronization",
        text: "Synchronization coordinates concurrent tasks. A deadlock can occur when processes wait indefinitely for resources held by one another.",
      },
      {
        heading: "Practice",
        text: "Solve a small FCFS or Round Robin scheduling example and calculate completion time, turnaround time, and waiting time.",
      },
    ],
  },
  7: {
    title: "Computer Networks",
    description:
      "Learn how computers communicate across local and global networks.",
    videoId: "IPvYjXCsTg8",
    videoLabel: "Computer Networking Course",
    topics: [
      {
        heading: "Network basics",
        text: "A computer network connects devices so they can exchange data and share resources.",
      },
      {
        heading: "TCP/IP and OSI models",
        text: "Networking models divide communication into layers. They help explain how applications, transport protocols, IP addressing, and physical links work together.",
      },
      {
        heading: "TCP and UDP",
        text: "TCP provides reliable, ordered delivery. UDP has lower overhead and does not guarantee delivery or ordering.",
      },
      {
        heading: "DNS and HTTP",
        text: "DNS helps resolve domain names to IP addresses. HTTP is used for web communication; HTTPS protects HTTP traffic using TLS.",
      },
      {
        heading: "Practice",
        text: "Explain what happens after entering a website address in a browser: DNS lookup, connection setup, HTTP request, server response, and rendering.",
      },
    ],
  },
  8: {
    title: "Interview Preparation",
    description:
      "Practice explaining projects, coding solutions, and core CS concepts.",
    videoId: "1t1_a1BZ04o",
    videoLabel: "Technical interview preparation",
    topics: [
      {
        heading: "Explain your project",
        text: "Describe the problem, intended users, technology choices, architecture, your own contribution, challenges, and what you would improve next.",
      },
      {
        heading: "DSA problem approach",
        text: "Clarify the problem, identify constraints, discuss a basic approach, improve it if possible, explain complexity, and test edge cases.",
      },
      {
        heading: "Core CS subjects",
        text: "Revise DBMS, operating systems, computer networks, object-oriented programming, and basic software engineering concepts.",
      },
      {
        heading: "Behavioral questions",
        text: "Use a specific example to describe a challenge, your actions, the result, and what you learned. Be honest about your role and experience.",
      },
      {
        heading: "Practice",
        text: "Prepare a two-minute project explanation and practice answering why you chose each major technology in your stack.",
      },
    ],
  },
};

const LearningModule = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const content = learningContent[id] || learningContent[1];

  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [activeTab, setActiveTab] = useState("video");

  const handleDocumentScroll = (event) => {
    const element = event.currentTarget;
    const scrollableHeight = element.scrollHeight - element.clientHeight;
    if (scrollableHeight <= 0) return;

    const percentage = Math.round((element.scrollTop / scrollableHeight) * 100);
    setProgress((current) => Math.max(current, percentage));
    if (percentage >= 90) setCompleted(true);
  };

  const markComplete = () => {
    setProgress(100);
    setCompleted(true);
  };
  useEffect(() => {
    localStorage.setItem(`learning-progress-${id}`, progress);
    localStorage.setItem(`learning-completed-${id}`, completed);

    window.dispatchEvent(new Event("learningProgressUpdated"));
  }, [id, progress, completed]);

  return (
    <div className="min-h-screen bg-[#050a18] text-white">
      <div className="h-14 border-b border-gray-800 bg-[#0b1222] flex items-center px-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white"
        >
          <ArrowLeft size={17} /> Back
        </button>
      </div>

      <main className="max-w-6xl mx-auto p-6">
        <div className="mb-5">
          <p className="text-xs text-blue-400">Module {id || 1}</p>
          <h1 className="text-2xl font-bold mt-1">{content.title}</h1>
          <p className="text-sm text-gray-400 mt-1">{content.description}</p>
        </div>

        <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-4 mb-5">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-gray-400">Your progress</span>
            <span className="text-blue-400">{progress}%</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setActiveTab("video")}
            className={`px-4 py-2 rounded-lg text-sm flex items-center gap-2 ${activeTab === "video" ? "bg-blue-600" : "bg-[#111a2d] border border-gray-800"}`}
          >
            <Play size={15} /> Video
          </button>
          <button
            onClick={() => setActiveTab("document")}
            className={`px-4 py-2 rounded-lg text-sm flex items-center gap-2 ${activeTab === "document" ? "bg-blue-600" : "bg-[#111a2d] border border-gray-800"}`}
          >
            <FileText size={15} /> Notes
          </button>
        </div>

        {activeTab === "video" ? (
          <section className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${content.videoId}`}
                title={content.videoLabel}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Clock size={16} />
                <span>{content.videoLabel}</span>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${content.videoId}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
              >
                Open on YouTube <ExternalLink size={14} />
              </a>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              If the video cannot be played here, use “Open on YouTube”. Some
              video owners restrict embedded playback.
            </p>
            <button
              onClick={markComplete}
              className="mt-4 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm font-medium"
            >
              Mark lesson as complete
            </button>
          </section>
        ) : (
          <section className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
            <div
              onScroll={handleDocumentScroll}
              className="bg-white text-gray-900 rounded-lg h-[550px] overflow-y-auto p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 text-blue-700 mb-3">
                <BookOpen size={20} />
                <span className="text-sm font-semibold">
                  PrepBuddy Learning Notes
                </span>
              </div>
              <h1 className="text-2xl font-bold">{content.title}</h1>
              <p className="text-sm text-gray-600 mt-3">
                {content.description}
              </p>
              {content.topics.map((topic, index) => (
                <article key={topic.heading} className="mt-7">
                  <h2 className="text-lg font-bold">
                    {index + 1}. {topic.heading}
                  </h2>
                  <p className="text-sm leading-7 mt-2">{topic.text}</p>
                </article>
              ))}
              <div className="mt-8 rounded-lg bg-blue-50 border border-blue-100 p-4">
                <h2 className="font-bold text-blue-900">Quick revision tip</h2>
                <p className="text-sm text-blue-900 mt-2">
                  Write a short summary in your own words and try the practice
                  task before moving to the next module.
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Scroll through the notes to update your progress.
            </p>
            <button
              onClick={markComplete}
              className="mt-4 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm font-medium"
            >
              Mark notes as complete
            </button>
          </section>
        )}

        {completed && (
          <div className="mt-5 bg-green-500/10 border border-green-500/30 rounded-xl p-4 flex items-center gap-3">
            <CheckCircle size={20} className="text-green-400" />
            <div>
              <p className="text-sm font-semibold text-green-400">
                Lesson completed
              </p>
              <p className="text-xs text-gray-400 mt-1">
                You have marked this learning material as completed.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default LearningModule;
