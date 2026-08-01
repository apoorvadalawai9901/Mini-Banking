// Authentication Routes
// Defines endpoints for login and authentication

const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');
const { authenticateToken } = require('../middleware/auth');

// POST /api/auth/login
router.post('/login', AuthController.login);

// GET /api/auth/me
router.get('/me', authenticateToken, AuthController.getCurrentUser);

module.exports = router;
