// server.js
/**
 * Main entry point for the Startup CRM Lite backend.
 * Sets up Express, registers middleware, routes, health‑check,
 * connects to MongoDB, and starts the HTTP server.
 */

// 1. DNS Resolution Fix (ఇది MongoDB కనెక్షన్ ఎర్రర్‌ను సాల్వ్ చేస్తుంది)
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config(); // Load environment variables early

import { connectDB } from './config/database.js';
import { errorHandler } from './middleware/errorHandler.js';

// Route modules – ensure these files exist in `backend/routes/`
import authRoutes from './routes/authRoutes.js';
import leadRoutes from './routes/leadRoutes.js';

const app = express();

// -------------------- Global Middleware --------------------
app.use(helmet()); // security headers
app.use(morgan('dev')); // request logging
app.use(
    cors({
        origin: process.env.FRONTEND_URL, // allowed frontend origin
        credentials: true,
    })
);
app.use(express.json({ limit: '10kb' })); // body parser with size limit
app.use(express.urlencoded({ extended: true })); // urlencoded bodies

// -------------------- Health Check --------------------
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date() });
});

// -------------------- API Routes --------------------
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);

// -------------------- Error Handling --------------------
// Must be registered *after* all routes
app.use(errorHandler);

// -------------------- Server Startup --------------------
const startServer = async () => {
    try {
        // Connect to MongoDB before listening
        await connectDB();

        const PORT = process.env.PORT || 5000;
        const MODE = process.env.NODE_ENV || 'development';

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT} in ${MODE} mode`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();