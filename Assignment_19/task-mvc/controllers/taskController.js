const { tasks } = require('../models/taskModel')

// GET all
exports.getTasks = (req, res) => {
  res.json(tasks)
}

// GET one
exports.getTaskById = (req, res) => {
  const task = tasks.find(t => t.id == req.params.id)
  task
    ? res.json(task)
    : res.status(404).json({ message: 'Task not found' })
}

// CREATE
exports.createTask = (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: false
  }
  tasks.push(newTask)
  res.status(201).json(newTask)
}

// UPDATE
exports.updateTask = (req, res) => {
  const task = tasks.find(t => t.id == req.params.id)

  if (task) {
    task.title = req.body.title || task.title
    task.completed = req.body.completed ?? task.completed
    res.json(task)
  } else {
    res.status(404).json({ message: 'Task not found' })
  }
}

// DELETE
exports.deleteTask = (req, res) => {
  const index = tasks.findIndex(t => t.id == req.params.id)

  if (index !== -1) {
    tasks.splice(index, 1)
    res.json({ message: 'Task deleted' })
  } else {
    res.status(404).json({ message: 'Task not found' })
  }
}