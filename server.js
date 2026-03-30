require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./backend/config/db');

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON bodies
app.use(express.static('frontend')); // Serve static frontend files

// Routes
app.use('/api/auth', require('./backend/routes/authRoutes'));
app.use('/api/courses', require('./backend/routes/courseRoutes'));
app.use('/api/enrollments', require('./backend/routes/enrollmentRoutes'));

// Error handler middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running at: http://localhost:${PORT}`));
