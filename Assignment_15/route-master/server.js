const express = require('express')
const app = express()

app.use(express.json())

const PORT = 3000

// Root Route
app.get('/', (req, res) => {
  res.send('📚 Bookstore API running successfully 🚀')
})

// Sample Data
let books = [
  { id: 1, title: 'Atomic Habits', authorId: 1 },
  { id: 2, title: 'Rich Dad Poor Dad', authorId: 2 }
]

let authors = [
  { id: 1, name: 'James Clear' },
  { id: 2, name: 'Robert Kiyosaki' }
]

/* ================= BOOK ROUTES ================= */

// Get all books
app.get('/books', (req, res) => {
  res.json(books)
})

// Get book by ID
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id == req.params.id)
  if (book) {
    res.json(book)
  } else {
    res.status(404).json({ message: 'Book not found' })
  }
})

// Add new book
app.post('/books', (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    authorId: req.body.authorId
  }
  books.push(newBook)
  res.status(201).json(newBook)
})

// Update book
app.put('/books/:id', (req, res) => {
  const book = books.find(b => b.id == req.params.id)

  if (book) {
    book.title = req.body.title || book.title
    book.authorId = req.body.authorId || book.authorId
    res.json(book)
  } else {
    res.status(404).json({ message: 'Book not found' })
  }
})

// Delete book
app.delete('/books/:id', (req, res) => {
  const exists = books.some(b => b.id == req.params.id)

  if (exists) {
    books = books.filter(b => b.id != req.params.id)
    res.json({ message: 'Book deleted successfully' })
  } else {
    res.status(404).json({ message: 'Book not found' })
  }
})

/* ================= AUTHOR ROUTES ================= */

// Get all authors
app.get('/authors', (req, res) => {
  res.json(authors)
})

// Get author by ID
app.get('/authors/:id', (req, res) => {
  const author = authors.find(a => a.id == req.params.id)

  if (author) {
    res.json(author)
  } else {
    res.status(404).json({ message: 'Author not found' })
  }
})

// Add new author
app.post('/authors', (req, res) => {
  const newAuthor = {
    id: authors.length + 1,
    name: req.body.name
  }
  authors.push(newAuthor)
  res.status(201).json(newAuthor)
})

// Get books by author
app.get('/authors/:id/books', (req, res) => {
  const authorBooks = books.filter(b => b.authorId == req.params.id)
  res.json(authorBooks)
})

/* ================= SERVER ================= */

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})