function TaskFilter({ filter, setFilter, tasks }) {
  
  return (
    <div className="task-filter-container">
      <button
        className={filter === "All" ? "active" : ""}
        onClick={() => setFilter("All")}
      >
        All ({tasks.length})
      </button>

      <button
        className={filter === "Todo" ? "active" : ""}
        onClick={() => setFilter("Todo")}
      >
        Todo ({tasks.filter((t) => t.status === "Todo").length})
      </button>

      <button
        className={filter === "In Progress" ? "active" : ""}
        onClick={() => setFilter("In Progress")}
      >
        In Progress ({tasks.filter((t) => t.status === "In Progress").length})
      </button>

      <button
        className={filter === "Done" ? "active" : ""}
        onClick={() => setFilter("Done")}
      >
        Done ({tasks.filter((t) => t.status === "Done").length})
      </button>
    </div>
  );
}

export default TaskFilter;
