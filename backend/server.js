const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { connectDB } = require('./src/config/database');
const { syncModels } = require('./src/models');
const authRoutes = require('./src/api/auth.routes');
const internshipRoutes = require('./src/api/internship.routes');
const workLogRoutes = require('./src/api/work_log.routes');
const certificateRoutes = require('./src/api/certificate.routes');
const adminRoutes = require('./src/api/admin.routes');

// Initialize Express app
const app = express();

// Connect to Database
connectDB();
// Sync Database Models
syncModels();

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // To parse JSON bodies
app.use(express.urlencoded({ extended: true })); // To parse URL-encoded bodies

// Serve static files from the 'uploads' directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Simple test route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Internship Management Portal API!' });
});

// API Routes
// Place more specific routes before generic ones
app.use('/api', authRoutes);
app.use('/api', workLogRoutes);
app.use('/api', internshipRoutes);
app.use('/api', certificateRoutes);
app.use('/api', adminRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));