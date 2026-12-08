import { useState } from "react";
import { Check, Square, Plus, Trash2 } from "lucide-react";

const TodayTasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Solve 2 Medium Problems", time: "30 min", done: true },
    { id: 2, title: "Review System Design", time: "45 min", done: true },
    { id: 3, title: "Update resume projects", time: "20 min", done: false },
    { id: 4, title: "Mock interview", time: "60 min", done: false },
    { id: 5, title: "Apply to 3 frontend roles", time: "15 min", done: false },
  ]);

  const [newTask, setNewTask] = useState("");

  // Add new task
  const addTask = () => {
    const title = newTask.trim();

    if (!title) {
      alert("Please enter a task first!");
      return;
    }

    const task = {
      id: Date.now(),
      title: title,
      time: "30 min",
      done: false,
    };

    setTasks((previousTasks) => [...previousTasks, task]);
    setNewTask("");
  };

  // Complete or uncomplete task
  const toggleTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== id));
  };

  // Count completed tasks
  const completed = tasks.filter((task) => task.done).length;

  return (
    <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5 text-white w-full mt-3">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Today's Tasks</h2>

        <p className="text-gray-400 text-xs mt-1">
          {completed} of {tasks.length} completed
        </p>
      </div>

      {/* Add Task */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addTask();
        }}
        className="flex flex-col sm:flex-row gap-2 mb-5"
      >
        <input
          type="text"
          placeholder="Write a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="flex-1 min-w-0 bg-gray-900 border border-gray-700 rounded-lg p-3 text-sm outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 rounded-lg px-4 py-3 flex items-center justify-center gap-2 text-sm transition"
        >
          <Plus size={16} />
          Add Task
        </button>
      </form>

      {/* Task List */}
      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`flex items-center gap-3 rounded-lg p-3 transition ${
              task.done
                ? "bg-green-500/10 border border-green-500/40"
                : "border border-gray-800"
            }`}
          >
            {/* Complete Button */}
            <button
              type="button"
              onClick={() => toggleTask(task.id)}
              className="shrink-0"
              aria-label={task.done ? "Mark incomplete" : "Mark complete"}
            >
              {task.done ? (
                <Check size={18} className="text-green-400" />
              ) : (
                <Square size={18} className="text-gray-500" />
              )}
            </button>

            {/* Task Details */}
            <div className="flex-1 min-w-0">
              <p
                className={`text-sm break-words ${
                  task.done ? "line-through text-gray-400" : "text-white"
                }`}
              >
                {task.title}
              </p>

              <p className="text-xs text-gray-500 mt-1">{task.time}</p>
            </div>

            {/* Delete Button */}
            <button
              type="button"
              onClick={() => deleteTask(task.id)}
              className="shrink-0 text-red-400 hover:text-red-300 hover:bg-red-500/10 p-2 rounded-lg transition"
              title="Delete task"
              aria-label={`Delete ${task.title}`}
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}

        {tasks.length === 0 && (
          <p className="text-center text-gray-500 text-sm py-6">
            No tasks available. Add a new task!
          </p>
        )}
      </div>
    </div>
  );
};

export default TodayTasks;
