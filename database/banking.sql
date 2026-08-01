-- Mini Banking Management System Database Schema
-- Created for BCA First Year Students

-- Create Database
CREATE DATABASE IF NOT EXISTS mini_banking;
USE mini_banking;

-- Users Table
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    role VARCHAR(20) DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT chk_role CHECK (role IN ('admin', 'manager')),
    CONSTRAINT chk_username_length CHECK (CHAR_LENGTH(username) >= 3)
);

-- Customers Table
CREATE TABLE customers (
    customer_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    mobile VARCHAR(15) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    address TEXT NOT NULL,
    date_of_birth DATE,
    gender VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT chk_mobile_length CHECK (CHAR_LENGTH(mobile) >= 10),
    CONSTRAINT chk_gender CHECK (gender IN ('Male', 'Female', 'Other')),
    INDEX idx_email (email),
    INDEX idx_mobile (mobile)
);

-- Accounts Table
CREATE TABLE accounts (
    account_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT NOT NULL,
    account_type VARCHAR(20) NOT NULL,
    account_number VARCHAR(20) UNIQUE NOT NULL,
    opening_balance DECIMAL(15, 2) NOT NULL DEFAULT 0.00,
    current_balance DECIMAL(15, 2) NOT NULL DEFAULT 0.00,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE,
    CONSTRAINT chk_account_type CHECK (account_type IN ('Savings', 'Current')),
    CONSTRAINT chk_status CHECK (status IN ('active', 'inactive', 'closed')),
    CONSTRAINT chk_balance CHECK (current_balance >= 0),
    INDEX idx_customer_id (customer_id),
    INDEX idx_account_number (account_number),
    INDEX idx_status (status)
);

-- Transactions Table
CREATE TABLE transactions (
    transaction_id INT PRIMARY KEY AUTO_INCREMENT,
    account_id INT NOT NULL,
    transaction_type VARCHAR(20) NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    balance_after DECIMAL(15, 2) NOT NULL,
    description VARCHAR(255),
    transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (account_id) REFERENCES accounts(account_id) ON DELETE CASCADE,
    CONSTRAINT chk_transaction_type CHECK (transaction_type IN ('Deposit', 'Withdrawal')),
    CONSTRAINT chk_amount CHECK (amount > 0),
    INDEX idx_account_id (account_id),
    INDEX idx_transaction_date (transaction_date),
    INDEX idx_transaction_type (transaction_type)
);

-- Insert Sample Users (passwords are bcrypt-hashed)
-- admin    -> admin123
-- manager1 -> manager123
INSERT INTO users (username, password, email, role) VALUES
('admin', '$2a$10$8ZPil0hGSpAfWW/TSvuHauovLaqCw/y3P8LwwRgurMEAfwcYy74mO', 'admin@minibank.com', 'admin'),
('manager1', '$2a$10$qc5gOitvS.LQ2MGRnqGDue45hD51ei66ZjGys3nBD49WpQ6MaD9Aa', 'manager@minibank.com', 'manager');

-- Insert Sample Customers
INSERT INTO customers (full_name, mobile, email, address, date_of_birth, gender) VALUES
('Rajesh Kumar', '9876543210', 'rajesh.kumar@email.com', '123 Main Street, New Delhi', '1995-03-15', 'Male'),
('Priya Singh', '9876543211', 'priya.singh@email.com', '456 Park Avenue, Mumbai', '1996-07-22', 'Female'),
('Amit Patel', '9876543212', 'amit.patel@email.com', '789 Tech Park, Bangalore', '1994-11-08', 'Male'),
('Neha Sharma', '9876543213', 'neha.sharma@email.com', '321 Garden Lane, Pune', '1997-05-30', 'Female'),
('Vikram Mehta', '9876543214', 'vikram.mehta@email.com', '654 Business District, Ahmedabad', '1993-09-12', 'Male');

-- Insert Sample Accounts
INSERT INTO accounts (customer_id, account_type, account_number, opening_balance, current_balance, status) VALUES
(1, 'Savings', 'ACC001001', 50000.00, 75000.00, 'active'),
(1, 'Current', 'ACC001002', 100000.00, 125000.00, 'active'),
(2, 'Savings', 'ACC002001', 30000.00, 45000.00, 'active'),
(3, 'Current', 'ACC003001', 200000.00, 215000.00, 'active'),
(4, 'Savings', 'ACC004001', 60000.00, 68000.00, 'active'),
(5, 'Current', 'ACC005001', 150000.00, 175000.00, 'active');

-- Insert Sample Transactions
INSERT INTO transactions (account_id, transaction_type, amount, balance_after, description) VALUES
(1, 'Deposit', 10000.00, 60000.00, 'ATM Deposit'),
(1, 'Deposit', 15000.00, 75000.00, 'Bank Transfer'),
(2, 'Deposit', 25000.00, 125000.00, 'Cheque Deposit'),
(3, 'Withdrawal', 5000.00, 40000.00, 'Cash Withdrawal'),
(3, 'Deposit', 10000.00, 45000.00, 'Monthly Salary'),
(4, 'Deposit', 15000.00, 215000.00, 'Client Payment'),
(5, 'Withdrawal', 2000.00, 66000.00, 'Bill Payment'),
(5, 'Deposit', 4000.00, 68000.00, 'Cash Deposit'),
(6, 'Deposit', 25000.00, 175000.00, 'Business Income');

-- Create Views for Dashboard Statistics
CREATE VIEW customer_stats AS
SELECT 
    COUNT(DISTINCT customer_id) as total_customers,
    COUNT(DISTINCT account_id) as total_accounts,
    SUM(current_balance) as total_balance
FROM accounts
WHERE status = 'active';

CREATE VIEW customer_account_summary AS
SELECT 
    c.customer_id,
    c.full_name,
    c.email,
    c.mobile,
    COUNT(a.account_id) as account_count,
    SUM(a.current_balance) as total_balance
FROM customers c
LEFT JOIN accounts a ON c.customer_id = a.customer_id
GROUP BY c.customer_id, c.full_name, c.email, c.mobile;

-- Display schema information
SELECT 'Database schema created successfully!' as status;
