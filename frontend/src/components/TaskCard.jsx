const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const formatDate = (date) => {
    if (!date) return 'No due date';

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
  };

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  const isOverdue =
    task.dueDate &&
    task.dueDate.slice(0, 10) < todayString &&
    task.status !== 'Completed';

  return (
    <article className="task-card">
      <div className="task-card-header">
        <span
          className={`priority-badge priority-${task.priority.toLowerCase()}`}
        >
          {task.priority} Priority
        </span>

        <span
          className={`status-badge status-${task.status
            .toLowerCase()
            .replace(/\s+/g, '-')}`}
        >
          {task.status}
        </span>
      </div>

      <h3 className="task-title">{task.title}</h3>

      <p className="task-description">
        {task.description || 'No description provided'}
      </p>

      <div className={`task-date ${isOverdue ? 'overdue' : ''}`}>
        Due: {formatDate(task.dueDate)}
        {isOverdue && <span> · Overdue</span>}
      </div>

      <div className="task-status-control">
        <label htmlFor={`status-${task._id}`}>
          Change status
        </label>

        <select
          id={`status-${task._id}`}
          value={task.status}
          onChange={(event) =>
            onStatusChange(task._id, event.target.value)
          }
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="btn btn-edit"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>

        <button
          type="button"
          className="btn btn-delete"
          onClick={() => onDelete(task._id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
};

export default TaskCard;