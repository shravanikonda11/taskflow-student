const Task = require('../models/Task');

exports.getAllTasks = async (req, res) => {
  try {
    const { search, priority, status, sort } = req.query;
    const filter = {};

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { title: { $regex: escapedSearch, $options: 'i' } },
        { description: { $regex: escapedSearch, $options: 'i' } }
      ];
    }
    if (priority) filter.priority = priority;
    if (status === 'completed') filter.completed = true;
    if (status === 'pending') filter.completed = false;

    let query = Task.find(filter);

    if (sort === 'deadline') query = query.sort({ deadline: 1 });
    else if (sort === 'priority') query = query.sort({ priority: -1 });
    else query = query.sort({ createdAt: -1 });

    const tasks = await query;
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch task' });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, description, priority, deadline } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    if (deadline && Number.isNaN(new Date(deadline).getTime())) {
      return res.status(400).json({ error: 'Deadline must be a valid date' });
    }

    const task = new Task({
      title: title.trim(),
      description: description?.trim() || '',
      priority: priority || 'Medium',
      deadline: deadline ? new Date(deadline) : null
    });

    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create task' });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { title, description, priority, deadline, completed } = req.body;
    const update = {};

    if (title !== undefined) {
      if (!title.trim()) return res.status(400).json({ error: 'Title cannot be empty' });
      update.title = title.trim();
    }
    if (description !== undefined) update.description = description.trim();
    if (priority !== undefined) update.priority = priority;
    if (deadline !== undefined) {
      if (deadline && Number.isNaN(new Date(deadline).getTime())) {
        return res.status(400).json({ error: 'Deadline must be a valid date' });
      }
      update.deadline = deadline ? new Date(deadline) : null;
    }
    if (completed !== undefined) update.completed = completed;

    const task = await Task.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ error: 'Task not found' });

    res.json(task);
  } catch (err) {
    res.status(400).json({ error: 'Failed to update task' });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const total = await Task.countDocuments();
    const completed = await Task.countDocuments({ completed: true });
    const pending = total - completed;
    const high = await Task.countDocuments({ priority: 'High' });
    const medium = await Task.countDocuments({ priority: 'Medium' });
    const low = await Task.countDocuments({ priority: 'Low' });
    const overdue = await Task.countDocuments({
      deadline: { $lt: new Date() },
      completed: false
    });

    res.json({ total, completed, pending, high, medium, low, overdue });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};