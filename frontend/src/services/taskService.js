const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5001/api/tasks';

// API req func
const request = async (url, options = {}) => {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || 'Something went wrong');
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
};

// get all tasks
export const getTasks = () => {
  return request(API_URL);
};

// get single task
export const getTaskById = (id) => {
  return request(`${API_URL}/${id}`);
};

// create task
export const createTask = (taskData) => {
  return request(API_URL, {
    method: 'POST',
    body: JSON.stringify(taskData),
  });
};

// Update a task
export const updateTask = (id, taskData) => {
  return request(`${API_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(taskData),
  });
};

// delt task
export const deleteTask = (id) => {
  return request(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
};