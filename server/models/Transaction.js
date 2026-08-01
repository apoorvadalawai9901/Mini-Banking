// Transaction Model
// Handles transaction-related database operations

const db = require('../config/database');

class Transaction {
    // Get all transactions
    static async getAll() {
        const sql = `
            SELECT 
                t.transaction_id,
                t.account_id,
                t.transaction_type,
                t.amount,
                t.balance_after,
                t.description,
                t.transaction_date,
                a.account_number,
                c.full_name,
                c.mobile
            FROM transactions t
            JOIN accounts a ON t.account_id = a.account_id
            JOIN customers c ON a.customer_id = c.customer_id
            ORDER BY t.transaction_date DESC
            LIMIT 100
        `;
        return await db.query(sql);
    }

    // Get transactions by account
    static async getByAccountId(accountId) {
        const sql = `
            SELECT * FROM transactions 
            WHERE account_id = ?
            ORDER BY transaction_date DESC
        `;
        return await db.query(sql, [accountId]);
    }

    // Get transaction by ID
    static async getById(transactionId) {
        const sql = 'SELECT * FROM transactions WHERE transaction_id = ?';
        const results = await db.query(sql, [transactionId]);
        return results.length > 0 ? results[0] : null;
    }

    // Record deposit
    static async recordDeposit(accountId, amount, description = '') {
        const connection = await db.pool.getConnection();
        
        try {
            // Start transaction
            await connection.beginTransaction();

            // Get current balance
            const [account] = await connection.execute(
                'SELECT current_balance FROM accounts WHERE account_id = ? FOR UPDATE',
                [accountId]
            );

            if (!account || account.length === 0) {
                throw new Error('Account not found');
            }

            const newBalance = parseFloat(account[0].current_balance) + parseFloat(amount);

            // Update account balance
            await connection.execute(
                'UPDATE accounts SET current_balance = ? WHERE account_id = ?',
                [newBalance, accountId]
            );

            // Record transaction
            const [result] = await connection.execute(
                `INSERT INTO transactions 
                (account_id, transaction_type, amount, balance_after, description) 
                VALUES (?, ?, ?, ?, ?)`,
                [accountId, 'Deposit', amount, newBalance, description]
            );

            // Commit transaction
            await connection.commit();

            return {
                transaction_id: result.insertId,
                transaction_type: 'Deposit',
                amount: amount,
                balance_after: newBalance,
                description: description
            };
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    }

    // Record withdrawal
    static async recordWithdrawal(accountId, amount, description = '') {
        const connection = await db.pool.getConnection();
        
        try {
            // Start transaction
            await connection.beginTransaction();

            // Get current balance with lock
            const [account] = await connection.execute(
                'SELECT current_balance FROM accounts WHERE account_id = ? FOR UPDATE',
                [accountId]
            );

            if (!account || account.length === 0) {
                throw new Error('Account not found');
            }

            const currentBalance = parseFloat(account[0].current_balance);
            const withdrawAmount = parseFloat(amount);

            // Check for sufficient balance
            if (currentBalance < withdrawAmount) {
                throw new Error('Insufficient balance');
            }

            const newBalance = currentBalance - withdrawAmount;

            // Update account balance
            await connection.execute(
                'UPDATE accounts SET current_balance = ? WHERE account_id = ?',
                [newBalance, accountId]
            );

            // Record transaction
            const [result] = await connection.execute(
                `INSERT INTO transactions 
                (account_id, transaction_type, amount, balance_after, description) 
                VALUES (?, ?, ?, ?, ?)`,
                [accountId, 'Withdrawal', amount, newBalance, description]
            );

            // Commit transaction
            await connection.commit();

            return {
                transaction_id: result.insertId,
                transaction_type: 'Withdrawal',
                amount: amount,
                balance_after: newBalance,
                description: description
            };
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    }

    // Get transaction statistics for account
    static async getStatistics(accountId) {
        const sql = `
            SELECT 
                COUNT(*) as total_transactions,
                SUM(CASE WHEN transaction_type = 'Deposit' THEN 1 ELSE 0 END) as total_deposits,
                SUM(CASE WHEN transaction_type = 'Withdrawal' THEN 1 ELSE 0 END) as total_withdrawals,
                SUM(CASE WHEN transaction_type = 'Deposit' THEN amount ELSE 0 END) as total_deposit_amount,
                SUM(CASE WHEN transaction_type = 'Withdrawal' THEN amount ELSE 0 END) as total_withdrawal_amount
            FROM transactions
            WHERE account_id = ?
        `;
        const results = await db.query(sql, [accountId]);
        return results.length > 0 ? results[0] : null;
    }
}

module.exports = Transaction;
