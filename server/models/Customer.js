// Customer Model
// Handles customer-related database operations

const db = require('../config/database');

class Customer {
    // Get all customers
    static async getAll() {
        const sql = `
            SELECT 
                c.customer_id,
                c.full_name,
                c.mobile,
                c.email,
                c.address,
                c.date_of_birth,
                c.gender,
                COUNT(a.account_id) as account_count,
                COALESCE(SUM(a.current_balance), 0) as total_balance,
                c.created_at
            FROM customers c
            LEFT JOIN accounts a ON c.customer_id = a.customer_id
            GROUP BY c.customer_id
            ORDER BY c.created_at DESC
        `;
        return await db.query(sql);
    }

    // Get customer by ID
    static async getById(customerId) {
        const sql = 'SELECT * FROM customers WHERE customer_id = ?';
        const results = await db.query(sql, [customerId]);
        return results.length > 0 ? results[0] : null;
    }

    // Create new customer
    static async create(data) {
        const sql = `
            INSERT INTO customers 
            (full_name, mobile, email, address, date_of_birth, gender) 
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        
        const results = await db.query(sql, [
            data.full_name,
            data.mobile,
            data.email,
            data.address,
            data.date_of_birth || null,
            data.gender || 'Other'
        ]);
        
        return {
            customer_id: results.insertId,
            ...data
        };
    }

    // Update customer
    static async update(customerId, data) {
        const sql = `
            UPDATE customers 
            SET full_name = ?, mobile = ?, email = ?, address = ?, date_of_birth = ?, gender = ?
            WHERE customer_id = ?
        `;
        
        await db.query(sql, [
            data.full_name,
            data.mobile,
            data.email,
            data.address,
            data.date_of_birth || null,
            data.gender || 'Other',
            customerId
        ]);
        
        return await this.getById(customerId);
    }

    // Delete customer
    static async delete(customerId) {
        const sql = 'DELETE FROM customers WHERE customer_id = ?';
        await db.query(sql, [customerId]);
        return true;
    }

    // Check if email exists
    static async emailExists(email, excludeId = null) {
        let sql = 'SELECT COUNT(*) as count FROM customers WHERE email = ?';
        const params = [email];
        
        if (excludeId) {
            sql += ' AND customer_id != ?';
            params.push(excludeId);
        }
        
        const results = await db.query(sql, params);
        return results[0].count > 0;
    }

    // Check if mobile exists
    static async mobileExists(mobile, excludeId = null) {
        let sql = 'SELECT COUNT(*) as count FROM customers WHERE mobile = ?';
        const params = [mobile];
        
        if (excludeId) {
            sql += ' AND customer_id != ?';
            params.push(excludeId);
        }
        
        const results = await db.query(sql, params);
        return results[0].count > 0;
    }
}

module.exports = Customer;
