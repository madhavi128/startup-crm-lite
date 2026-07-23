// utils/apiResponse.js
/**
 * Helper functions to send consistent JSON responses.
 * All functions accept the Express response object and return early.
 */

/** Success response
 * @param {import('express').Response} res
 * @param {*} data - Payload to send (object, array, etc.)
 * @param {string} [message='Operation successful']
 * @param {number} [statusCode=200]
 */
export const successResponse = (res, data, message = 'Operation successful', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

/** Error response
 * @param {import('express').Response} res
 * @param {string} message - Error description
 * @param {number} [statusCode=500]
 * @param {any} [errors=null] - Optional additional error details (e.g., validation errors)
 */
export const errorResponse = (res, message, statusCode = 500, errors = null) => {
  const payload = { success: false, message };
  if (errors) payload.errors = errors;
  return res.status(statusCode).json(payload);
};

/** Paginated response
 * @param {import('express').Response} res
 * @param {Array} data - Array of items for the current page
 * @param {number} total - Total number of items across all pages
 * @param {number} page - Current page number
 * @param {number} limit - Items per page
 */
export const paginatedResponse = (res, data, total, page, limit) => {
  const totalPages = Math.ceil(total / limit);
  return res.status(200).json({
    success: true,
    data,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages,
    },
  });
};
