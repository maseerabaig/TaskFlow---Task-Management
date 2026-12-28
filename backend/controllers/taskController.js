const mongoose = require('mongoose');
const Task = require('../models/Task');

// task fields
const allowedFields = [
  'title',
  'description',
  'status',
  'priority',
  'dueDate',
];

const filterTaskData = (body) => {
  const data = {};

  allowedFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      data[field] = body[field];
    }
  });

  return data;
};

// error handlin
const handleError = (err, res) => {
  if (
    err.name === 'ValidationError' ||
    err.name === 'CastError'
  ) {
    return res.status(400).json({ error: err.message });
  }

  console.error(err);
  return res.status(500).json({
    error: 'Internal server error',
  });
};

// create task
const createTask = async (req, res) => {
  try {
    const taskData = filterTaskData(req.body || {});
    const task = await Task.create(taskData);

    res.status(201).json(task);
  } catch (err) {
    handleError(err, res);
  }
};

// get all tasks
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (err) {
    handleError(err, res);
  }
};

// get task by id
const getTaskById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        error: 'Invalid task ID format',
      });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        error: 'Task not found',
      });
    }

    res.status(200).json(task);
  } catch (err) {
    handleError(err, res);
  }
};

// update
const updateTask = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        error: 'Invalid task ID format',
      });
    }

    const taskData = filterTaskData(req.body || {});

    if (Object.keys(taskData).length === 0) {
      return res.status(400).json({
        error: 'No valid fields provided for update',
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: taskData },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        error: 'Task not found',
      });
    }

    res.status(200).json(task);
  } catch (err) {
    handleError(err, res);
  }
};

// Delete
const deleteTask = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        error: 'Invalid task ID format',
      });
    }

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        error: 'Task not found',
      });
    }

    res.status(204).send();
  } catch (err) {
    handleError(err, res);
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
};