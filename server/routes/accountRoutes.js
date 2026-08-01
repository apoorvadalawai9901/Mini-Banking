// Account Routes
// Defines endpoints for account management

const express = require('express');
const router = express.Router();
const AccountController = require('../controllers/AccountController');
const { authenticateToken } = require('../middleware/auth');

// GET /api/accounts
router.get('/', authenticateToken, AccountController.getAll);

// GET /api/accounts/customer/:customerId
router.get('/customer/:customerId', authenticateToken, AccountController.getByCustomerId);

// GET /api/accounts/:id
router.get('/:id', authenticateToken, AccountController.getById);

// POST /api/accounts
router.post('/', authenticateToken, AccountController.create);

module.exports = router;
