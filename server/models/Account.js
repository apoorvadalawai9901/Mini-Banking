// Account Model
// Handles account-related database operations

const db = require('../config/database');

class Account {
    // Get all accounts
    static async getAll() {
        const sql = `
            SELECT 
                a.account_id,
                a.customer_id,
                a.account_type,
                a.account_number,
                a.opening_balance,
                a.current_balance,
                a.status,
                c.full_name,
                c.email,
                c.mobile,
                a.created_at
            FROM accounts a
            JOIN customers c ON a.customer_id = c.customer_id
            ORDER BY a.created_at DESC
        `;
        return await db.query(sql);
    }

    // Get accounts by customer
    static async getByCustomerId(customerId) {
        const sql = `
            SELECT * FROM accounts 
            WHERE customer_id = ? AND status = 'active'
            ORDER BY created_at DESC
        `;
        return await db.query(sql, [customerId]);
    }

    // Get account by ID
    static async getById(accountId) {
        const sql = 'SELECT * FROM accounts WHERE account_id = ?';
        const results = await db.query(sql, [accountId]);
        return results.length > 0 ? results[0] : null;
    }

    // Create new account
    static async create(data) {
        // Generate unique account number
        const accountNumber = `ACC${data.customer_id.toString().padStart(3, '0')}${Date.now().toString().slice(-3)}`;
        
        const sql = `
            INSERT INTO accounts 
            (customer_id, account_type, account_number, opening_balance, current_balance, status) 
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        
        const results = await db.query(sql, [
            data.customer_id,
            data.account_type,
            accountNumber,
            data.opening_balance || 0,
            data.opening_balance || 0,
            'active'
        ]);
        
        return {
            account_id: results.insertId,
            account_number: accountNumber,
            ...data
        };
    }

    // Get account details with customer info
    static async getDetails(accountId) {
        const sql = `
            SELECT 
                a.*,
                c.full_name,
                c.email,
                c.mobile,
                c.address
            FROM accounts a
            JOIN customers c ON a.customer_id = c.customer_id
            WHERE a.account_id = ?
        `;
        const results = await db.query(sql, [accountId]);
        return results.length > 0 ? results[0] : null;
    }

    // Check if account number exists
    static async accountNumberExists(accountNumber, excludeId = null) {
        let sql = 'SELECT COUNT(*) as count FROM accounts WHERE account_number = ?';
        const params = [accountNumber];
        
        if (excludeId) {
            sql += ' AND account_id != ?';
            params.push(excludeId);
        }
        
        const results = await db.query(sql, params);
        return results[0].count > 0;
    }
}

module.exports = Account;
