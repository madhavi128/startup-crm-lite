// middleware/errorHandler.js
/**
 * Global Express error handling middleware.
 * Handles Mongoose validation, casting, duplicate key, JWT, and generic errors.
 * In development mode (`process.env.NODE_ENV === 'development'`) the stack trace
 * is included in the JSON response for easier debugging.
 */

import { errorResponse } from '../utils/apiResponse.js';

const errorHandler = (err, req, res, next) => {
  // Default values
  let statusCode = 500;
  let message = 'Server error';
  let errors = null;

  // Mongoose ValidationError – send field‑by‑field messages
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
  }
  // Mongoose CastError – typically an invalid ObjectId
  else if (err.name === 'CastError') {
    statusCode = 404;
    message = 'Resource not found';
  }
  // MongoDB duplicate key error (e.g., email uniqueness)
  else if (err.code && err.code === 11000) {
    statusCode = 409;
    // Identify which field caused the duplicate
    const dupField = Object.keys(err.keyValue)[0];
    message = `${dupField.charAt(0).toUpperCase() + dupField.slice(1)} already exists`;
  }
  // JWT errors – from jsonwebtoken library
  else if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Invalid or expired token';
  }
  // Any other error – keep defaults (500)

  // Include stack trace only in development
  const responsePayload = {
    success: false,
    message,
  };

  if (errors) responsePayload.errors = errors;
  if (process.env.NODE_ENV === 'development' && err.stack) {
    responsePayload.stack = err.stack;
  }

  return res.status(statusCode).json(responsePayload);
};

export default errorHandler;