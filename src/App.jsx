import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import Stats from "./components/Stats";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("student-tasks");
    return saved ? JSON.parse(saved) : [
      { id: 1, title: "Complete algebra problem set", subject: "Math", priority: "High", dueDate: "2026-05-20", completed: false },
      { id: 2, title: "Read Chapter 3 of The Great Gatsby", subject: "English", priority: "Medium", dueDate: "2026-05-22", completed: false },
      { id: 3, title: "Study the periodic table", subject: "Science", priority: "Low", dueDate: "2026-05-18", completed: true },
    ];
  });

  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("student-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(newTask) {
    setTasks([...tasks, { ...newTask, id: Date.now(), completed: false }]);
  }

  function toggleTask(id) {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  function deleteTask(id) {
    setTasks(tasks.filter(t => t.id !== id));
  }

  function getFilteredTasks() {
    if (filter === "Active") return tasks.filter(t => !t.completed);
    if (filter === "Completed") return tasks.filter(t => t.completed);
    if (filter === "High Priority") return tasks.filter(t => t.priority === "High");
    return tasks;
  }

  return (
    <div className="app">
      <header className="header">
        <h1>📚 Study Tasks</h1>
        <p>Stay on top of your assignments</p>
      </header>
      <Stats tasks={tasks} />
      <TaskForm onAdd={addTask} />
      <FilterBar current={filter} onChange={setFilter} />
      <TaskList tasks={getFilteredTasks()} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}