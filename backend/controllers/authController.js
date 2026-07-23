// controllers/authController.js
/**
 * Authentication Controller for Startup CRM Lite.
 * Implements user registration, login, profile retrieval, profile updates, and JWT creation.
 * All responses follow the unified response guidelines and exclude sensitive fields.
 */

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

/**
 * Helper function (not a route handler) to generate a JWT token.
 * Uses process.env.JWT_SECRET and process.env.JWT_EXPIRES_IN.
 * 
 * @param {string} userId - ID of the user
 * @returns {string} JWT Token
 */
export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
};

/**
 * Register a new user.
 * POST /api/auth/register
 */
export const register = async (req, res, next) => {
  console.log("Register API reached");
  try {
    const { name, email, password, role } = req.body;

    // Check if user already exists
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return errorResponse(res, 'User already exists with this email', 409);
    }

    // Create new User document. Password hashing is done automatically by pre-save hook in User model.
    const user = await User.create({
      name,
      email,
      password,
      role,
    });

    // Generate JWT: specific requirement to use '7d' for register route JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    // Exclude password from the response
    const userObj = user.toJSON();

    return successResponse(res, { token, user: userObj }, 'Registration successful', 201);
  } catch (err) {
    next(err);
  }
};

/**
 * Log in an existing user.
 * POST /api/auth/login
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user by email and explicitly select the password field for verification
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    // Compare entered password with stored hashed password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    // Check if account is deactivated
    if (user.isActive === false) {
      return errorResponse(res, 'Account is deactivated', 403);
    }

    // Generate JWT token using the helper function
    const token = generateToken(user._id);

    // Sanitize user object (omit password)
    const userObj = user.toJSON();

    return successResponse(res, { token, user: userObj }, 'Login successful');
  } catch (err) {
    next(err);
  }
};

/**
 * Get the profile of the currently logged-in user.
 * GET /api/auth/me
 */
export const getProfile = async (req, res, next) => {
  try {
    // req.user has already been populated and sanitized (password omitted) by protect middleware
    return successResponse(res, req.user, 'Profile retrieved successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * Update the logged-in user's profile.
 * PUT /api/auth/profile
 */
export const updateProfile = async (req, res, next) => {
  try {
    const { name, oldPassword, password } = req.body;

    // Fetch user from DB, selecting password for old password validation if necessary
    const user = await User.findById(req.user._id).select('+password');
    if (!user) {
      return errorResponse(res, 'User not found', 404);
    }

    // Allow updating name only (email modifications are ignored to preserve verification requirements)
    if (name !== undefined) {
      user.name = name;
    }

    // If new password is provided, validate the old password first
    if (password) {
      if (!oldPassword) {
        return errorResponse(res, 'Old password is required to set a new password', 400);
      }
      
      const isMatch = await user.comparePassword(oldPassword);
      if (!isMatch) {
        return errorResponse(res, 'Incorrect old password', 401);
      }

      // Assign new password. The pre-save hook in models/User.js will handle the hashing.
      user.password = password;
    }

    await user.save();

    // Sanitize and return updated user info
    const updatedUserObj = user.toJSON();

    return successResponse(res, updatedUserObj, 'Profile updated successfully');
  } catch (err) {
    next(err);
  }
};
