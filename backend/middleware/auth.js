// middleware/auth.js
/**
 * Authentication middleware that verifies the incoming JSON Web Token (JWT).
 * Attaches the authenticated user (without password) to req.user.
 */

import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { errorResponse } from '../utils/apiResponse.js';

export const protect = async (req, res, next) => {
  let token;
  const authHeader = req.headers.authorization;

  // Extract the token from Authorization header: 'Bearer <token>'
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  // If token is missing
  if (!token) {
    return errorResponse(res, 'No token provided, access denied', 401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find the user in database
    const user = await User.findById(decoded.id).select('-password');
    
    // If user not found
    if (!user) {
      return errorResponse(res, 'User belonging to this token no longer exists', 401);
    }

    req.user = user;
    next();
  } catch (err) {
    // If token has expired
    if (err.name === 'TokenExpiredError') {
      return errorResponse(res, 'Token has expired, please login again', 401);
    }
    // If token is invalid (signature failure, malformed token, etc.)
    return errorResponse(res, 'Token is invalid', 401);
  }
};
