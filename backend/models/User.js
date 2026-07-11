// models/User.js
/**
 * User Mongoose Model
 * @module models/User
 */
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const { Schema } = mongoose;

/**
 * @typedef {Object} User
 * @property {string} name - User's full name. Required, trimmed, between 2 and 50 characters.
 * @property {string} email - User's email address. Required, unique, stored in lowercase, trimmed. Must be a valid email format.
 * @property {string} password - Hashed password string. Required, minimum length 6 characters.
 * @property {string} role - Role of the user, either 'admin' or 'user'. Defaults to 'user'.
 * @property {boolean} isActive - Flag indicating if the user account is active. Defaults to true.
 * @property {Date} createdAt - Timestamp of creation (auto-generated).
 * @property {Date} updatedAt - Timestamp of last update (auto-generated).
 */

/**
 * User schema definition.
 */
const UserSchema = new Schema(
  {
    /**
     * User's full name.
     */
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name must be at most 50 characters'],
    },
    /**
     * User's email address.
     */
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        // Simple email regex
        /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
        'Email must be a valid email address',
      ],
    },
    /**
     * Hashed password.
     */
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
    },
    /**
     * Role of the user.
     */
    role: {
      type: String,
      enum: {
        values: ['admin', 'user'],
        message: "Role must be either 'admin' or 'user'",
      },
      default: 'user',
    },
    /**
     * Indicates if the account is active.
     */
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Pre‑save middleware to hash password when modified
UserSchema.pre('save', async function (next) {
  if (this.isModified('password')) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});

/**
 * Compare a candidate password with the stored hashed password.
 * @param {string} candidatePassword - Plain text password to compare.
 * @returns {Promise<boolean>} - True if passwords match.
 */
UserSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
UserSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

// Export schema and model separately
export const UserSchemaExport = UserSchema;
const User = mongoose.model('User', UserSchema);
export default User;
