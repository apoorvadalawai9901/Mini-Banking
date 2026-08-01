// Authentication Controller
// Handles login and authentication operations

const User = require('../models/User');
const { generateToken } = require('../middleware/auth');

class AuthController {
    // Login user
    static async login(req, res, next) {
        try {
            const { username, password } = req.body;

            // Validate input
            if (!username || !password) {
                return res.status(400).json({
                    success: false,
                    message: 'Username and password are required'
                });
            }

            // Authenticate user
            const result = await User.authenticate(username, password);

            if (!result.success) {
                return res.status(401).json({
                    success: false,
                    message: result.message
                });
            }

            // Generate JWT token
            const token = generateToken(result.user);

            // Return success response with token
            res.status(200).json({
                success: true,
                message: 'Login successful',
                token: token,
                user: result.user
            });

        } catch (error) {
            next(error);
        }
    }

    // Get current user info
    static async getCurrentUser(req, res, next) {
        try {
            const user = await User.findById(req.user.user_id);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            res.status(200).json({
                success: true,
                user: user
            });

        } catch (error) {
            next(error);
        }
    }
}

module.exports = AuthController;
