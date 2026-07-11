// utils/apiResponse.js
/**
 * Helper functions to send consistent API responses.
 * All responses follow the shape { success: boolean, message?, data?, errors?, pagination? }.
 */

/**
 * Send a successful response.
 * @param {import('express').Response} res - Express response object
 * @param {*} data - Payload to return
 * @param {string} [message='Success'] - Optional success message
 * @param {number} [statusCode=200] - HTTP status code (defaults to 200)
 */
export const successResponse = (res, data, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

/**
 * Send an error response.
 * @param {import('express').Response} res - Express response object
 * @param {string} message - Error message to send
 * @param {number} [statusCode=500] - HTTP status code (defaults to 500)
 * @param {*} [errors=null] - Optional detailed errors (e.g., validation errors)
 */
export const errorResponse = (res, message, statusCode = 500, errors = null) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};

/**
 * Send a paginated response.
 * @param {import('express').Response} res - Express response object
 * @param {Array} data - Array of items for the current page
 * @param {number} total - Total number of items across all pages
 * @param {number} page - Current page number (1-indexed)
 * @param {number} limit - Number of items per page
 */
export const paginatedResponse = (res, data, total, page, limit) => {
  const pages = Math.ceil(total / limit);
  return res.status(200).json({
    success: true,
    data,
    pagination: {
      total,
      page,
      limit,
      pages,
    },
  });
};
