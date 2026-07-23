// routes/leadRoutes.js
/**
 * Lead CRUD and Analytics routes – all protected.
 */

import express from 'express';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import * as leadController from '../controllers/leadController.js';
import { body, param, query } from 'express-validator';

const router = express.Router();

// Apply authentication to all routes in this router
router.use(protect);

// Global Validation rules for creating/updating leads
const leadValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('company')
    .trim()
    .notEmpty().withMessage('Company is required'),
  body('email')
    .trim()
    .isEmail().withMessage('Valid email is required'),
  body('status')
    .optional()
    .isIn(['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'])
    .withMessage('Invalid status value'),
  body('source')
    .optional()
    .isIn(['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Other'])
    .withMessage('Invalid source value'),
];

// ----- 1. ANALYTICS & SEARCH ENDPOINTS -----
// (డైనమిక్ /:id రూట్ కంటే ముందే వీటిని ఉంచాలి, లేదంటే 'stats' ని కూడా ID అనుకుని ఎర్రర్ వస్తుంది)

// GET /api/leads/stats – get overall lead statistics
router.get(
  '/stats',
  leadController.getLeadStats
);

// GET /api/leads/monthly-stats – get 6 months overview
router.get(
  '/monthly-stats',
  leadController.getMonthlyStats
);

// GET /api/leads/search – autocomplete quick search
router.get(
  '/search',
  [
    query('q').optional().isString(),
    query('limit').optional().isInt({ min: 1 }).toInt()
  ],
  validate,
  leadController.searchLeads
);

// ----- 2. CORE CRUD ENDPOINTS -----

// GET /api/leads – list leads with filtering/pagination
router.get(
  '/',
  [
    query('status').optional().isString(),
    query('source').optional().isString(),
    query('search').optional().isString(),
    query('page').optional().isInt({ min: 1 }).toInt(),
    query('limit').optional().isInt({ min: 1 }).toInt(),
    query('sortBy').optional().isString(),
    query('sortOrder').optional().isIn(['asc', 'desc']),
  ],
  validate,
  leadController.getLeads
);

// POST /api/leads – create a new lead
router.post('/', leadValidation, validate, leadController.createLead);

// GET /api/leads/:id – fetch a single lead
router.get(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid lead ID')],
  validate,
  leadController.getLeadById
);

// PUT /api/leads/:id – update a lead
router.put(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid lead ID'),
    ...leadValidation,
  ],
  validate,
  leadController.updateLead
);

// PATCH /api/leads/:id/status – update lead status only
router.patch(
  '/:id/status',
  [
    param('id').isMongoId().withMessage('Invalid lead ID'),
    body('status')
      .isIn(['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'])
      .withMessage('Invalid status value'),
  ],
  validate,
  leadController.updateLeadStatus
);

// DELETE /api/leads/:id – delete a lead
router.delete(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid lead ID')],
  validate,
  leadController.deleteLead
);

export default router;