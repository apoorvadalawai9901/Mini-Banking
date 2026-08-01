// Customer Routes
// Defines endpoints for customer management

const express = require('express');
const router = express.Router();
const CustomerController = require('../controllers/CustomerController');
const { authenticateToken } = require('../middleware/auth');

// GET /api/customers
router.get('/', authenticateToken, CustomerController.getAll);

// GET /api/customers/:id
router.get('/:id', authenticateToken, CustomerController.getById);

// POST /api/customers
router.post('/', authenticateToken, CustomerController.create);

// PUT /api/customers/:id
router.put('/:id', authenticateToken, CustomerController.update);

// DELETE /api/customers/:id
router.delete('/:id', authenticateToken, CustomerController.delete);

module.exports = router;
