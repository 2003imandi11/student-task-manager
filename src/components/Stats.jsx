export default function Stats({ tasks }) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const remaining = total - completed;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  
    return (
      <div className="stats">
        <div className="stat-card">
          <span className="stat-value">{total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{remaining}</span>
          <span className="stat-label">Remaining</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{completed}</span>
          <span className="stat-label">Completed</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{percent}%</span>
          <span className="stat-label">Done</span>
        </div>
      </div>
    );
  }