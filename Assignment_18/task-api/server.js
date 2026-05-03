const express = require('express')
const app = express()

app.use(express.json())

const PORT = 3000

// Root
app.get('/', (req, res) => {
  res.send('✅ Task API running')
})

// Sample Data
let tasks = [
  { id: 1, title: 'Learn Node', completed: false },
  { id: 2, title: 'Build API', completed: true }
]

/* ========= CRUD ========= */

// GET all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks)
})

// GET single task
app.get('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id == req.params.id)
  task
    ? res.json(task)
    : res.status(404).json({ message: 'Task not found' })
})

// CREATE task
app.post('/tasks', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: false
  }
  tasks.push(newTask)
  res.status(201).json(newTask)
})

// UPDATE task
app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id == req.params.id)

  if (task) {
    task.title = req.body.title || task.title
    task.completed = req.body.completed ?? task.completed
    res.json(task)
  } else {
    res.status(404).json({ message: 'Task not found' })
  }
})

// DELETE task
app.delete('/tasks/:id', (req, res) => {
  const exists = tasks.some(t => t.id == req.params.id)

  if (exists) {
    tasks = tasks.filter(t => t.id != req.params.id)
    res.json({ message: 'Task deleted' })
  } else {
    res.status(404).json({ message: 'Task not found' })
  }
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})