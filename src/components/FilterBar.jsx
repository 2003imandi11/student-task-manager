export default function FilterBar({ current, onChange }) {
    const filters = ["All", "Active", "Completed", "High Priority"];
  
    return (
      <div className="filter-bar">
        {filters.map(f => (
          <button
            key={f}
            className={`filter-btn ${current === f ? "filter-active" : ""}`}
            onClick={() => onChange(f)}
          >
            {f}
          </button>
        ))}
      </div>
    );
  }