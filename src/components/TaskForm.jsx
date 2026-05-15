import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Math");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  function handleSubmit() {
    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }
    onAdd({ title: title.trim(), subject, priority, dueDate });
    setTitle("");
    setSubject("Math");
    setPriority("Medium");
    setDueDate("");
    setError("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleSubmit();
  }

  return (
    <div className="card form-card">
      <h2 className="form-title">Add New Task</h2>
      <div className="form-group">
        <label>Task Title</label>
        <input
          type="text"
          placeholder="e.g. Complete history essay..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          className="input"
        />
        {error && <p className="error">{error}</p>}
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Subject</label>
          <select value={subject} onChange={e => setSubject(e.target.value)} className="input">
            <option>Math</option>
            <option>Science</option>
            <option>English</option>
            <option>History</option>
            <option>Geography</option>
            <option>Art</option>
            <option>Other</option>
          </select>
        </div>
        <div className="form-group">
          <label>Priority</label>
          <select value={priority} onChange={e => setPriority(e.target.value)} className="input">
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
        <div className="form-group">
          <label>Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            className="input"
          />
        </div>
      </div>
      <button className="btn-primary" onClick={handleSubmit}>+ Add Task</button>
    </div>
  );
}