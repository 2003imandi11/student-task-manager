export default function TaskItem({ task, onToggle, onDelete }) {
    function formatDate(dateStr) {
      if (!dateStr) return null;
      const date = new Date(dateStr + "T00:00:00");
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    }
  
    function isOverdue() {
      if (!task.dueDate || task.completed) return false;
      return new Date(task.dueDate) < new Date(new Date().toDateString());
    }
  
    const priorityClass = {
      High: "badge badge-high",
      Medium: "badge badge-medium",
      Low: "badge badge-low"
    }[task.priority] || "badge";
  
    const subjectClass = {
      Math: "badge badge-math",
      Science: "badge badge-science",
      English: "badge badge-english",
      History: "badge badge-history",
      Geography: "badge badge-geo",
      Art: "badge badge-art",
      Other: "badge badge-other",
    }[task.subject] || "badge badge-other";
  
    return (
      <div className={`task-item card ${task.completed ? "task-done" : ""} ${isOverdue() ? "task-overdue" : ""}`}>
        <button
          className={`check-btn ${task.completed ? "checked" : ""}`}
          onClick={() => onToggle(task.id)}
          aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
        >
          {task.completed && "✓"}
        </button>
        <div className="task-content">
          <p className="task-title">{task.title}</p>
          <div className="task-meta">
            <span className={subjectClass}>{task.subject}</span>
            <span className={priorityClass}>{task.priority}</span>
            {task.dueDate && (
              <span className={`due-date ${isOverdue() ? "overdue-text" : ""}`}>
                📅 {formatDate(task.dueDate)} {isOverdue() && "— Overdue!"}
              </span>
            )}
          </div>
        </div>
        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          🗑️
        </button>
      </div>
    );
  }