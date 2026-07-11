// config/database.js
/**
 * MongoDB connection helper.
 * Connects to MongoDB Atlas using Mongoose.
 * Reads the connection string from process.env.MONGODB_URI.
 * Logs a friendly success message with the host name.
 */
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    const host = conn.connection.host || conn.connection.name || '';
    console.log(`MongoDB Atlas Connected: ${host}`);
  } catch (error) {
    console.error('Database connection error:', error.message);
    process.exit(1);
  }
};