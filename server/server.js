import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import apiRouter from './routes/api.js';

// Load Environment Variables
dotenv.config();

// Establish MongoDB Connection
connectDB();

// Initialize Express App
const app = express();

// Middlewares
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Morgan request logging in development
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Mount Api Router
app.use('/api', apiRouter);

// Serve uploads folder statically for assets retrieval
app.use('/uploads', express.static('uploads'));

// 404 handler for unmatched routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Resource not found: ${req.originalUrl}`,
  });
});

// Global Centralized Error Handler Middleware
app.use((err, req, res, next) => {
  console.error(`[Error Handler] Catastrophe logged: ${err.message}`);
  
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

// Start Server Listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[Server] SRMIST Research Portal backend running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
