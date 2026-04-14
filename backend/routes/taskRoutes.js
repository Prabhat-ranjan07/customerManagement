const express = require('express');
const { getTasks, createTask, updateTaskStatus, deleteTask } = require('../controllers/taskController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, getTasks)
  .post(protect, createTask);

router.route('/:id')
  .put(protect, updateTaskStatus)
  .delete(protect, deleteTask);

module.exports = router;
