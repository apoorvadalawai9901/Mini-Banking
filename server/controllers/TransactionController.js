// Transaction Controller
// Handles transaction operations (deposit, withdrawal, history)

const Transaction = require('../models/Transaction');
const Account = require('../models/Account');

class TransactionController {
    // Get all transactions
    static async getAll(req, res, next) {
        try {
            const transactions = await Transaction.getAll();

            res.status(200).json({
                success: true,
                data: transactions
            });

        } catch (error) {
            next(error);
        }
    }

    // Get transactions by account ID
    static async getByAccountId(req, res, next) {
        try {
            const { accountId } = req.params;

            // Check if account exists
            const account = await Account.getById(accountId);
            if (!account) {
                return res.status(404).json({
                    success: false,
                    message: 'Account not found'
                });
            }

            const transactions = await Transaction.getByAccountId(accountId);

            res.status(200).json({
                success: true,
                data: transactions
            });

        } catch (error) {
            next(error);
        }
    }

    // Record deposit
    static async deposit(req, res, next) {
        try {
            const { account_id, amount, description } = req.body;

            // Validate input
            if (!account_id || !amount) {
                return res.status(400).json({
                    success: false,
                    message: 'Account ID and amount are required'
                });
            }

            // Validate amount
            const depositAmount = parseFloat(amount);
            if (isNaN(depositAmount) || depositAmount <= 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Amount must be a positive number'
                });
            }

            // Check if account exists
            const account = await Account.getById(account_id);
            if (!account) {
                return res.status(404).json({
                    success: false,
                    message: 'Account not found'
                });
            }

            // Check if account is active
            if (account.status !== 'active') {
                return res.status(400).json({
                    success: false,
                    message: 'Account is not active'
                });
            }

            // Record deposit
            const transaction = await Transaction.recordDeposit(
                account_id,
                depositAmount,
                description || 'Deposit'
            );

            res.status(201).json({
                success: true,
                message: 'Deposit recorded successfully',
                data: transaction
            });

        } catch (error) {
            next(error);
        }
    }

    // Record withdrawal
    static async withdraw(req, res, next) {
        try {
            const { account_id, amount, description } = req.body;

            // Validate input
            if (!account_id || !amount) {
                return res.status(400).json({
                    success: false,
                    message: 'Account ID and amount are required'
                });
            }

            // Validate amount
            const withdrawAmount = parseFloat(amount);
            if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Amount must be a positive number'
                });
            }

            // Check if account exists
            const account = await Account.getById(account_id);
            if (!account) {
                return res.status(404).json({
                    success: false,
                    message: 'Account not found'
                });
            }

            // Check if account is active
            if (account.status !== 'active') {
                return res.status(400).json({
                    success: false,
                    message: 'Account is not active'
                });
            }

            // Record withdrawal
            const transaction = await Transaction.recordWithdrawal(
                account_id,
                withdrawAmount,
                description || 'Withdrawal'
            );

            res.status(201).json({
                success: true,
                message: 'Withdrawal recorded successfully',
                data: transaction
            });

        } catch (error) {
            if (error.message === 'Insufficient balance') {
                return res.status(400).json({
                    success: false,
                    message: 'Insufficient balance in account'
                });
            }
            next(error);
        }
    }

    // Get transaction statistics
    static async getStatistics(req, res, next) {
        try {
            const { accountId } = req.params;

            // Check if account exists
            const account = await Account.getById(accountId);
            if (!account) {
                return res.status(404).json({
                    success: false,
                    message: 'Account not found'
                });
            }

            const statistics = await Transaction.getStatistics(accountId);

            res.status(200).json({
                success: true,
                data: statistics || {
                    total_transactions: 0,
                    total_deposits: 0,
                    total_withdrawals: 0,
                    total_deposit_amount: 0,
                    total_withdrawal_amount: 0
                }
            });

        } catch (error) {
            next(error);
        }
    }
}

module.exports = TransactionController;
