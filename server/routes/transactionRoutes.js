// Transaction Routes
// Defines endpoints for transactions (deposit, withdrawal, history)

const express = require('express');
const router = express.Router();
const TransactionController = require('../controllers/TransactionController');
const { authenticateToken } = require('../middleware/auth');

// GET /api/transactions
router.get('/', authenticateToken, TransactionController.getAll);

// GET /api/transactions/account/:accountId
router.get('/account/:accountId', authenticateToken, TransactionController.getByAccountId);

// GET /api/transactions/statistics/:accountId
router.get('/statistics/:accountId', authenticateToken, TransactionController.getStatistics);

// POST /api/transactions/deposit
router.post('/deposit', authenticateToken, TransactionController.deposit);

// POST /api/transactions/withdraw
router.post('/withdraw', authenticateToken, TransactionController.withdraw);

module.exports = router;
