// User Model
// Handles user-related database operations

const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
    // Find user by username
    static async findByUsername(username) {
        const sql = 'SELECT * FROM users WHERE username = ?';
        const results = await db.query(sql, [username]);
        return results.length > 0 ? results[0] : null;
    }

    // Find user by ID
    static async findById(userId) {
        const sql = 'SELECT user_id, username, email, role FROM users WHERE user_id = ?';
        const results = await db.query(sql, [userId]);
        return results.length > 0 ? results[0] : null;
    }

    // Verify password
    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }

    // Hash password
    static async hashPassword(password) {
        const salt = await bcrypt.genSalt(10);
        return await bcrypt.hash(password, salt);
    }

    // Authenticate user
    static async authenticate(username, password) {
        const user = await this.findByUsername(username);
        
        if (!user) {
            return { success: false, message: 'User not found' };
        }

        const isPasswordValid = await this.verifyPassword(password, user.password);
        
        if (!isPasswordValid) {
            return { success: false, message: 'Invalid password' };
        }

        return { 
            success: true, 
            user: {
                user_id: user.user_id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        };
    }

    // Create new user
    static async create(username, email, password, role = 'admin') {
        const hashedPassword = await this.hashPassword(password);
        const sql = 'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)';
        
        const results = await db.query(sql, [username, email, hashedPassword, role]);
        return results.insertId;
    }
}

module.exports = User;
