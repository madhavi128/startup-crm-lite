// models/User.js
/**
 * User model definition for Startup CRM Lite.
 *
 * @module models/User
 */

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const { Schema } = mongoose;

/**
 * User schema.
 *
 * @typedef {Object} User
 * @property {string} name – Full name of the user. Required, trimmed,
 *   between 2 and 50 characters.
 * @property {string} email – Email address. Required, unique, stored lowercase,
 *   trimmed, validated against a standard email regex.
 * @property {string} password – Hashed password. Required, minimum length 6
 *   characters before hashing (will be hashed automatically).
 * @property {string} role – Role of the user, enum `['admin', 'user']`.
 *   Defaults to `'user'`.
 * @property {boolean} isActive – Flag indicating whether the account is
 *   active. Defaults to `true`.
 * @property {Date} createdAt – Timestamp when the user document was created.
 * @property {Date} updatedAt – Timestamp when the user document was last
 *   updated.
 */
const userSchema = new Schema(
  {
    /** Full name of the user. */
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name must be at most 50 characters'],
    },

    /** Email address (unique). */
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Email must be a valid email address'],
    },

    /** Hashed password. */
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
    },

    /** Role of the user – admin or regular user. */
    role: {
      type: String,
      enum: ['admin', 'user'],
      default: 'user',
    },

    /** Account active flag. */
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true } // automatically adds createdAt & updatedAt
);

/* ------------------------------------------------------------------
   Pre‑save middleware – hash password if it has been modified.
------------------------------------------------------------------- */
userSchema.pre('save', async function (next) {
  // `this` is the document being saved
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10); // 10 salt rounds
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

/* ------------------------------------------------------------------
   Instance method – compare supplied password with stored hash.
------------------------------------------------------------------- */
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

/* ------------------------------------------------------------------
   Remove password from JSON output (e.g., when sending user data to client).
------------------------------------------------------------------- */
userSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.password;
    return ret;
  },
});

/* ------------------------------------------------------------------
   Export both the compiled model and the raw schema.
------------------------------------------------------------------- */
const User = mongoose.model('User', userSchema);
export { User, userSchema };
