const express = require('express')
const app = express()

const PORT = 3000

// Route 1
app.get('/', (req, res) => {
  res.send('Hello, Server is running 🚀')
})

// Route 2
app.get('/about', (req, res) => {
  res.send('This is About Page')
})

// Route 3
app.get('/contact', (req, res) => {
  res.send('Contact us at support@example.com')
})

// Route 4
app.get('/user', (req, res) => {
  res.json({
    name: 'Ullas',
    role: 'Developer'
  })
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})