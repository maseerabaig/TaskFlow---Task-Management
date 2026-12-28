const TaskFilter = ({ filters, onFilterChange }) => {
  const handleChange = (event) => {
    const { name, value } = event.target;

    onFilterChange({
      ...filters,
      [name]: value,
    });
  };

  const handleReset = () => {
    onFilterChange({
      search: '',
      status: 'All',
      priority: 'All',
    });
  };

  return (
    <div className="task-filters">
      <div className="filter-group search-group">
        <label htmlFor="search">Search Tasks</label>
        <input
          id="search"
          type="search"
          name="search"
          placeholder="Search by title or description..."
          value={filters.search}
          onChange={handleChange}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="filter-status">Status</label>
        <select
          id="filter-status"
          name="status"
          value={filters.status}
          onChange={handleChange}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-priority">Priority</label>
        <select
          id="filter-priority"
          name="priority"
          value={filters.priority}
          onChange={handleChange}
        >
          <option value="All">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <button
        type="button"
        className="btn btn-secondary"
        onClick={handleReset}
      >
        Reset Filters
      </button>
    </div>
  );
};

export default TaskFilter;