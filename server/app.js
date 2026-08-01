// Mini Banking Management System - Express Server
// Main application file

const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import configuration and database
const config = require('./config/config');
const { testConnection } = require('./config/database');

// Import routes
const authRoutes = require('./routes/authRoutes');
const customerRoutes = require('./routes/customerRoutes');
const accountRoutes = require('./routes/accountRoutes');
const transactionRoutes = require('./routes/transactionRoutes');

// Import middleware
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

// Initialize Express app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: config.corsOrigin,
    credentials: true
}));

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running',
        environment: config.env
    });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/accounts', accountRoutes);
app.use('/api/transactions', transactionRoutes);

// 404 Handler
app.use(notFoundHandler);

// Error Handler (must be last)
app.use(errorHandler);

// Start Server
const PORT = config.port;
const HOST = config.host;

const server = app.listen(PORT, HOST, async () => {
    console.log(`\n===================================`);
    console.log(`Mini Banking System Server`);
    console.log(`===================================`);
    console.log(`Environment: ${config.env}`);
    console.log(`Server running at: http://${HOST}:${PORT}`);
    console.log(`===================================\n`);

    // Test database connection
    await testConnection();
});

// Handle server errors
server.on('error', (error) => {
    console.error('Server error:', error.message);
    process.exit(1);
});

// Handle process termination
process.on('SIGINT', () => {
    console.log('\n\nServer shutting down...');
    server.close(() => {
        console.log('Server stopped');
        process.exit(0);
    });
});

module.exports = app;
