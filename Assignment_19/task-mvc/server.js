const express = require('express')
const app = express()

const taskRoutes = require('./routes/taskRoutes')

app.use(express.json())

// Root
app.get('/', (req, res) => {
  res.send('✅ Task MVC API running')
})

// Use routes
app.use('/', taskRoutes)

const PORT = 3000

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})