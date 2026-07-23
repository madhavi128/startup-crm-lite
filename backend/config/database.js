// config/database.js
/**
 * MongoDB connection configuration.
 * Uses Mongoose + dotenv to establish a connection to MongoDB Atlas.
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load .env variables
dotenv.config();

/**
 * Connect to the MongoDB Atlas cluster.
 * Note: Modern Mongoose and MongoDB drivers have `useNewUrlParser: true` and
 * `useUnifiedTopology: true` enabled by default. Passing them explicitly in newer
 * versions can cause a MongoParseError and crash the application.
 *
 * @returns {Promise<void>} Resolves when the connection succeeds.
 */
export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);

        // Log the host for verification
        console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('MongoDB connection error:', error);
        // Exit because the app cannot run without a DB connection
        process.exit(1);
    }
};
