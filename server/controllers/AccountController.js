// Account Controller
// Handles account management operations

const Account = require('../models/Account');
const Customer = require('../models/Customer');

class AccountController {
    // Get all accounts
    static async getAll(req, res, next) {
        try {
            const accounts = await Account.getAll();

            res.status(200).json({
                success: true,
                data: accounts
            });

        } catch (error) {
            next(error);
        }
    }

    // Get accounts by customer ID
    static async getByCustomerId(req, res, next) {
        try {
            const { customerId } = req.params;

            // Check if customer exists
            const customer = await Customer.getById(customerId);
            if (!customer) {
                return res.status(404).json({
                    success: false,
                    message: 'Customer not found'
                });
            }

            const accounts = await Account.getByCustomerId(customerId);

            res.status(200).json({
                success: true,
                data: accounts
            });

        } catch (error) {
            next(error);
        }
    }

    // Get account by ID
    static async getById(req, res, next) {
        try {
            const { id } = req.params;

            const account = await Account.getDetails(id);

            if (!account) {
                return res.status(404).json({
                    success: false,
                    message: 'Account not found'
                });
            }

            res.status(200).json({
                success: true,
                data: account
            });

        } catch (error) {
            next(error);
        }
    }

    // Create new account
    static async create(req, res, next) {
        try {
            const { customer_id, account_type, opening_balance } = req.body;

            // Validate input
            if (!customer_id || !account_type) {
                return res.status(400).json({
                    success: false,
                    message: 'Customer ID and account type are required'
                });
            }

            // Validate account type
            if (!['Savings', 'Current'].includes(account_type)) {
                return res.status(400).json({
                    success: false,
                    message: 'Account type must be Savings or Current'
                });
            }

            // Check if customer exists
            const customer = await Customer.getById(customer_id);
            if (!customer) {
                return res.status(404).json({
                    success: false,
                    message: 'Customer not found'
                });
            }

            // Validate opening balance
            const balance = parseFloat(opening_balance) || 0;
            if (balance < 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Opening balance cannot be negative'
                });
            }

            // Create account
            const account = await Account.create({
                customer_id,
                account_type,
                opening_balance: balance
            });

            res.status(201).json({
                success: true,
                message: 'Account created successfully',
                data: account
            });

        } catch (error) {
            next(error);
        }
    }
}

module.exports = AccountController;
