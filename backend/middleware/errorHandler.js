// Error Handler Middleware - Catch and format errors consistently
const multer = require('multer');

/**
 * Centralized error handling middleware
 * Catches all errors from controllers and formats responses
 */
const errorHandler = (err, req, res, next) => {
  // Default error values
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  
  // Handle Multer file upload errors
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      statusCode = 400;
      message = 'File size exceeds the limit';
    } else if (err.code === 'LIMIT_FILE_COUNT') {
      statusCode = 400;
      message = 'Too many files';
    } else {
      statusCode = 400;
      message = err.message;
    }
  }
  
  // Handle Cloudinary errors
  if (err.http_code) {
    statusCode = err.http_code;
    message = err.message;
  }
  
  // Handle MongoDB validation errors
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map(e => e.message)
      .join(', ');
  }
  
  // Handle MongoDB duplicate key errors
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue)[0];
    message = `${field} already exists`;
  }
  
  // Log error for debugging
  console.error(`[ERROR] ${statusCode}: ${message}`, err);
  
  // Send error response
  return res.status(statusCode).json({
    success: false,
    message: message,
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

module.exports = errorHandler;
