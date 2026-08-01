// Database Configuration
// This file manages the connection to MySQL database

const mysql = require('mysql2/promise');
require('dotenv').config();

// Create connection pool for better performance and reusability
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'mini_banking',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    multipleStatements: false
});

// Test database connection
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('✓ Database connected successfully');
        connection.release();
    } catch (error) {
        console.error('✗ Database connection error:', error.message);
        process.exit(1);
    }
};

// Export pool and test function
module.exports = {
    pool,
    testConnection,
    
    // Helper function to execute queries
    query: async (sql, values = []) => {
        const connection = await pool.getConnection();
        try {
            const [results] = await connection.execute(sql, values);
            return results;
        } finally {
            connection.release();
        }
    }
};
