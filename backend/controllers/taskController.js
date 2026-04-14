const Task = require('../models/Task');

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user._id })
      .populate('customer', 'name company email')
      .sort('dueDate');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, description, dueDate, status, customer } = req.body;
    const task = new Task({
      title,
      description,
      dueDate,
      status,
      customer: customer || undefined,
      assignedTo: req.user._id
    });
    const createdTask = await task.save();
    
    // Return populated
    const populated = await Task.findById(createdTask._id).populate('customer', 'name company');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateTaskStatus = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (task) {
      if (task.assignedTo.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
        res.status(401);
        throw new Error('Not authorized');
      }
      task.status = req.body.status || task.status;
      const updated = await task.save();
      const populated = await Task.findById(updated._id).populate('customer', 'name company');
      res.json(populated);
    } else {
      res.status(404);
      throw new Error('Task not found');
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (task) {
      if (task.assignedTo.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
        res.status(401);
        throw new Error('Not authorized');
      }
      await task.deleteOne();
      res.json({ message: 'Task removed' });
    } else {
      res.status(404);
      throw new Error('Task not found');
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
