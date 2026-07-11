// models/Lead.js
/**
 * Lead Mongoose Model
 * @module models/Lead
 */
import mongoose from 'mongoose';
export const LEAD_STATUSES = [
  'New',
  'Contacted',
  'Meeting Scheduled',
  'Proposal Sent',
  'Won',
  'Lost',
];
const { Schema, Types } = mongoose;

/**
 * @typedef {Object} Lead
 * @property {string} name - Lead's full name. Required, trimmed, between 2 and 100 characters.
 * @property {string} company - Company name of the lead. Required, trimmed.
 * @property {string} email - Lead's email address. Required, trimmed, valid email format.
 * @property {string} [phone] - Optional phone number, trimmed.
 * @property {string} status - Current status of the lead. Enum matching frontend values.
 * @property {string} source - Source from which lead originated. Enum matching frontend values.
 * @property {string} [notes] - Optional notes about the lead, max 1000 characters.
 * @property {ObjectId} owner - Reference to the User who created the lead. Required.
 * @property {Date} createdAt - Timestamp of creation (auto-generated).
 * @property {Date} updatedAt - Timestamp of last update (auto-generated).
 */

/**
 * Lead schema definition.
 */
const LeadSchema = new Schema(
  {
    /**
     * Lead's full name.
     */
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name must be at most 100 characters'],
    },
    /**
     * Company name of the lead.
     */
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
    },
    /**
     * Lead's email address.
     */
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      match: [
        /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
        'Email must be a valid email address',
      ],
      index: true,
    },
    /**
     * Optional phone number.
     */
    phone: {
      type: String,
      trim: true,
    },
    /**
     * Current status of the lead.
     */
    status: {
      type: String,
      enum: {
        values: ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost', 'LEAD_STATUSES'],
        message: "Status must be one of: New, Contacted, Meeting Scheduled, Proposal Sent, Won, Lost",
      },
      default: 'New',
    },
    /**
     * Source from which the lead originated.
     */
    source: {
      type: String,
      enum: {
        values: ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Other'],
        message: "Source must be one of: Website, Referral, LinkedIn, Cold Call, Email Campaign, Other",
      },
      default: 'Website',
    },
    /**
     * Optional notes about the lead.
     */
    notes: {
      type: String,
      maxlength: [1000, 'Notes cannot exceed 1000 characters'],
    },
    /**
     * Reference to the User who created this lead.
     */
    owner: {
      type: Types.ObjectId,
      ref: 'User',
      required: [true, 'Owner reference is required'],
    },
  },
  { timestamps: true }
);

// Virtual: age (days since creation)
LeadSchema.virtual('age').get(function () {
  const now = new Date();
  const diff = now - this.createdAt; // milliseconds
  return Math.floor(diff / (1000 * 60 * 60 * 24)); // days
});

// Compound index for fast filtered queries
LeadSchema.index({ owner: 1, status: 1 });

// Export schema and model separately
export const LeadSchemaExport = LeadSchema;
const Lead = mongoose.model('Lead', LeadSchema);
export default Lead;
