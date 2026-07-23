// routes/authRoutes.js
/**
 * Authentication routes for Startup CRM Lite.
 * Exposes endpoints for user registration, authentication, and profile management.
 */

import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  register,
  login,
  getProfile,
  updateProfile,
} from '../controllers/authController.js';

const router = express.Router();

/* 
 * NOTE FOR PRODUCTION DEPLOYMENT:
 * To protect authentication endpoints from brute-force and DDoS attacks, 
 * rate-limiting middleware (such as `express-rate-limit`) should be applied here.
 * For example:
 * 
 * import rateLimit from 'express-rate-limit';
 * const authLimiter = rateLimit({
 *   windowMs: 15 * 60 * 1000, // 15 minutes
 *   max: 50, // Limit each IP to 50 requests per windowMs
 *   message: 'Too many authentication attempts, please try again after 15 minutes'
 * });
 * 
 * router.use(authLimiter);
 */

// -------------------- Validation Chains --------------------

const registerValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
];

const loginValidation = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required'),
];

const updateProfileValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('password')
    .optional()
    .isLength({ min: 6 }).withMessage('New password must be at least 6 characters long'),
];

// -------------------- Endpoints Wire-up --------------------

// 1. POST /api/auth/register – Public registration
router.post('/register', registerValidation, validate, register);

// 2. POST /api/auth/login – Public login
router.post('/login', loginValidation, validate, login);

// 3. GET /api/auth/me – Protected route to fetch current profile
router.get('/me', protect, getProfile);

// 4. GET /api/auth/profile – Protected route alias to fetch current profile
router.get('/profile', protect, getProfile);

// 5. PUT /api/auth/profile – Protected route to update profile details (name/password)
router.put('/profile', protect, updateProfileValidation, validate, updateProfile);

// Extra alias route to allow PUT /api/auth/me
router.put('/me', protect, updateProfileValidation, validate, updateProfile);

export default router;
