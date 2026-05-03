require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const { protect } = require('./middleware/authMiddleware');
const { authorize } = require('./middleware/roleMiddleware');

const app = express();
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// Protected Routes with Role Guards
app.get('/api/user/dashboard', protect, (req, res) => {
  res.json({ msg: `Welcome ${req.user.username}, this is the User Dashboard` });
});

app.get('/api/admin/stats', protect, authorize('admin'), (req, res) => {
  res.json({ msg: 'Welcome Admin! Here are the secret system stats.' });
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/role-guard')
  .then(() => {
    console.log('Connected to MongoDB');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error(err));
