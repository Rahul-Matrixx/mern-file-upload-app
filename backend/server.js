// Main Server File - Express.js backend setup
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/database');
const authRoutes = require('./routes/auth');
const fileRoutes = require('./routes/files');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables from .env file
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// ============ MIDDLEWARE ============

// Enable CORS for frontend communication
app.use(cors({
  origin: process.env.FRONTEND_URL || ['http://localhost:3000', 'http://localhost:3001'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// Parse incoming JSON requests
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ============ DATABASE CONNECTION ============

// Connect to MongoDB
connectDB();

// ============ ROUTES ============

// Authentication endpoints (register, login, get profile)
app.use('/api/auth', authRoutes);

// File management endpoints (upload, list, delete, etc.)
app.use('/api/files', fileRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'File Upload Management API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      files: '/api/files',
      health: '/api/health'
    }
  });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// ============ ERROR HANDLING ============

// Error handler middleware (must be last)
app.use(errorHandler);

// ============ PRODUCTION STATIC FILE SERVING ============

// Serve static files from React build in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../fullstack-project/build')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../fullstack-project/build', 'index.html'));
  });
}

// ============ SERVER STARTUP ============

// Function to find an available port
const findAvailablePort = (startPort) => {
  return new Promise((resolve, reject) => {
    const server = require('http').createServer();
    server.listen(startPort, () => {
      const port = server.address().port;
      server.close(() => resolve(port));
    });
    server.on('error', () => {
      // Port in use, try next
      findAvailablePort(startPort + 1).then(resolve).catch(reject);
    });
  });
};

// Start server on available port
findAvailablePort(PORT).then((availablePort) => {
  app.listen(availablePort, () => {
    console.log(`Server running on port ${availablePort}`);
  });
}).catch((err) => {
  console.error('Failed to find available port:', err);
});
