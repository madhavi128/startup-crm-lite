// models/Lead.js
/**
 * Lead model definition for Startup CRM Lite.
 * Enhanced with indexes to support advanced querying, pagination, and search.
 */

import mongoose from 'mongoose';

const { Schema } = mongoose;

/**
 * Lead schema.
 */
const leadSchema = new Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true, minlength: [2, 'Name must be at least 2 characters'], maxlength: [100, 'Name must be at most 100 characters'] },
    company: { type: String, required: [true, 'Company is required'], trim: true },
    email: { type: String, required: [true, 'Email is required'], trim: true, match: [/^\S+@\S+\.\S+$/, 'Email must be a valid email address'] },
    phone: { type: String, trim: true },
    status: { type: String, enum: ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'], default: 'New' },
    source: { type: String, enum: ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Other'], default: 'Website' },
    notes: { type: String, maxlength: [1000, 'Notes cannot exceed 1000 characters'] },
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: [true, 'Owner is required'] },
  },
  { timestamps: true }
);

/** Virtual field – age in days since creation */
leadSchema.virtual('age').get(function () {
  const now = new Date();
  const diffMs = now - this.createdAt;
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
});

/** Indexes for fast queries */
// Owner + status – used for most filtered list queries
leadSchema.index({ owner: 1, status: 1 });
// Owner + source – used when filtering by source
leadSchema.index({ owner: 1, source: 1 });
// Owner + createdAt – supports date range filtering and month‑based stats
leadSchema.index({ owner: 1, createdAt: 1 });
// Text index for autocomplete / search on name, email, company (scoped to owner via query)
leadSchema.index({ name: 'text', email: 'text', company: 'text' }, { default_language: 'none' });

const Lead = mongoose.model('Lead', leadSchema);
export { Lead, leadSchema };
