// middleware/errorHandler.js
/**
 * Global Express error handling middleware.
 * Returns JSON with a consistent shape and appropriate HTTP status.
 * In development, the stack trace is included for debugging.
 */

import { errorResponse } from '../utils/apiResponse.js';

/**
 * Express error handler.
 *
 * @param {Error} err – The error object.
 * @param {import('express').Request} req – Express request.
 * @param {import('express').Response} res – Express response.
 * @param {Function} next – Next middleware (unused, required for signature).
 */
export const errorHandler = (err, req, res, next) => {
  // Default values – will be overridden by specific cases
  let statusCode = 500;
  let message = 'Server error';
  let extra = null;

  // ---------- Mongoose ValidationError ----------
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    // Collect field‑by‑field messages
    extra = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
  }

  // ---------- Mongoose CastError (invalid ObjectId) ----------
  else if (err.name === 'CastError') {
    statusCode = 404;
    message = 'Resource not found';
  }

  // ---------- Duplicate key (e.g., email) ----------
  else if (err.code && err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue)[0];
    message = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`;
  }

  // ---------- JWT errors ----------
  else if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Invalid or expired authentication token';
  }

  // ---------- Development vs Production ----------
  if (process.env.NODE_ENV !== 'production') {
    // expose stack and any extra details for debugging
    return errorResponse(res, message, statusCode, {
      stack: err.stack,
      errors: extra,
    });
  }

  // Production – never leak stack trace or internal details
  return errorResponse(res, message, statusCode, extra);
};
