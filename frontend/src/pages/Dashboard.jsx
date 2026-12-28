import { useState, useEffect } from 'react';

import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import TaskFilter from '../components/TaskFilter';

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from '../services/taskService';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [filters, setFilters] = useState({
    search: '',
    status: 'All',
    priority: 'All',
  });

  // fetching tasks when app loads
  useEffect(() => {
    let active = true;

    const fetchTasks = async () => {
      try {
        const data = await getTasks();

        if (active) {
          setTasks(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchTasks();

    return () => {
      active = false;
    };
  }, []);

  // clearin success msg
  useEffect(() => {
    if (!success) return;

    const timer = setTimeout(() => {
      setSuccess('');
    }, 3000);

    return () => clearTimeout(timer);
  }, [success]);

  // opn create task form
  const handleCreate = () => {
    setEditingTask(null);
    setShowForm(true);
    setError('');
  };

  // opn edit task form
  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
    setError('');
  };

  // close task form
  const handleCancel = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  // create || update task
  const handleSubmit = async (taskData) => {
    setIsSubmitting(true);
    setError('');

    try {
      if (editingTask) {
        const updatedTask = await updateTask(
          editingTask._id,
          taskData
        );

        setTasks((prev) =>
          prev.map((task) =>
            task._id === updatedTask._id
              ? updatedTask
              : task
          )
        );

        setSuccess('Task updated successfully');
      } else {
        const newTask = await createTask(taskData);

        setTasks((prev) => [newTask, ...prev]);
        setSuccess('Task created successfully');
      }

      setShowForm(false);
      setEditingTask(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  // delete task
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?'
    );

    if (!confirmed) return;

    setError('');

    try {
      await deleteTask(id);

      setTasks((prev) =>
        prev.filter((task) => task._id !== id)
      );

      setSuccess('Task deleted successfully');
    } catch (err) {
      setError(err.message);
    }
  };

  // update task status 
  const handleStatusChange = async (id, status) => {
    setError('');

    try {
      const updatedTask = await updateTask(id, { status });

      setTasks((prev) =>
        prev.map((task) =>
          task._id === id ? updatedTask : task
        )
      );

      setSuccess('Task status updated successfully');
    } catch (err) {
      setError(err.message);
    }
  };

  // search & filter 
  const filteredTasks = tasks.filter((task) => {
    const search = filters.search.trim().toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      (task.description || '').toLowerCase().includes(search);

    const matchesStatus =
      filters.status === 'All' ||
      task.status === filters.status;

    const matchesPriority =
      filters.priority === 'All' ||
      task.priority === filters.priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // dashboard task-status
  const stats = {
    total: tasks.length,
    pending: tasks.filter(
      (task) => task.status === 'Pending'
    ).length,
    inProgress: tasks.filter(
      (task) => task.status === 'In Progress'
    ).length,
    completed: tasks.filter(
      (task) => task.status === 'Completed'
    ).length,
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>TaskFlow</h1>
          <p>Organize your tasks. Stay productive.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={handleCreate}
          disabled={loading || showForm}
        >
          + New Task
        </button>
      </header>

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="success-message" role="status">
          {success}
        </div>
      )}

      <section className="stats-grid">
        <div className="stat-card stat-total">
          <p>Total Tasks</p>
          <h2>{stats.total}</h2>
        </div>

        <div className="stat-card stat-pending">
          <p>Pending</p>
          <h2>{stats.pending}</h2>
        </div>

        <div className="stat-card stat-progress">
          <p>In Progress</p>
          <h2>{stats.inProgress}</h2>
        </div>

        <div className="stat-card stat-completed">
          <p>Completed</p>
          <h2>{stats.completed}</h2>
        </div>
      </section>

      {showForm && (
        <section className="form-container">
          <TaskForm
            key={editingTask?._id || 'new'}
            task={editingTask}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isSubmitting={isSubmitting}
          />
        </section>
      )}

      <section className="tasks-section">
        <div className="section-header">
          <h2>My Tasks</h2>
          <span>
            {filteredTasks.length} of {tasks.length} tasks
          </span>
        </div>

        <TaskFilter
          filters={filters}
          onFilterChange={setFilters}
        />

        <TaskList
          tasks={filteredTasks}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      </section>

      <footer className="dashboard-footer">
        <p>TaskFlow — Task Management Application</p>
      </footer>
    </div>
  );
};

export default Dashboard;