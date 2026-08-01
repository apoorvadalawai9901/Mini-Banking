# Mini Banking Management System

A comprehensive banking management system built for BCA first-year students to understand full-stack web development concepts using HTML5, CSS3, Bootstrap 5, JavaScript, Node.js, Express.js, and MySQL.

## Features

- **User Authentication**: Secure login system with JWT tokens
- **Customer Management**: Create, read, update, and delete customer records
- **Account Management**: Manage Savings and Current accounts for customers
- **Transaction Management**: Record deposits and withdrawals with balance tracking
- **Dashboard**: Real-time statistics and quick actions
- **Transaction History**: Complete audit trail of all transactions
- **Data Validation**: Client-side and server-side validation
- **Error Handling**: Comprehensive error messages and alerts

## Technology Stack

### Frontend
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with custom properties
- **Bootstrap 5**: Responsive design framework
- **JavaScript (Vanilla)**: DOM manipulation and API integration

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MySQL**: Relational database management
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing and security

## Project Structure

```
mini-banking-system/
├── client/                          # Frontend files
│   ├── login.html                  # Login page
│   ├── dashboard.html              # Dashboard page
│   ├── customers.html              # Customer management page
│   ├── accounts.html               # Account management page
│   ├── transactions.html           # Transaction management page
│   ├── css/
│   │   └── style.css              # Custom styles
│   ├── js/
│   │   ├── api.js                 # API communication utilities
│   │   ├── auth.js                # Authentication logic
│   │   ├── dashboard.js           # Dashboard functionality
│   │   ├── customers.js           # Customer management logic
│   │   ├── accounts.js            # Account management logic
│   │   └── transactions.js        # Transaction functionality
│   └── images/                    # Image assets
│
├── server/                          # Backend files
│   ├── config/
│   │   ├── database.js            # Database connection
│   │   └── config.js              # Server configuration
│   ├── controllers/
│   │   ├── AuthController.js      # Authentication logic
│   │   ├── CustomerController.js  # Customer operations
│   │   ├── AccountController.js   # Account operations
│   │   └── TransactionController.js # Transaction operations
│   ├── models/
│   │   ├── User.js                # User model
│   │   ├── Customer.js            # Customer model
│   │   ├── Account.js             # Account model
│   │   └── Transaction.js         # Transaction model
│   ├── routes/
│   │   ├── authRoutes.js          # Authentication routes
│   │   ├── customerRoutes.js      # Customer routes
│   │   ├── accountRoutes.js       # Account routes
│   │   └── transactionRoutes.js   # Transaction routes
│   ├── middleware/
│   │   ├── auth.js                # Authentication middleware
│   │   └── errorHandler.js        # Error handling middleware
│   ├── app.js                     # Express application
│   └── package.json               # Project dependencies
│
├── database/
│   └── banking.sql                # Database schema and sample data
│
├── postman/
│   └── Mini Banking.postman_collection.json  # API testing collection
│
└── README.md                        # Project documentation
```

## Installation Guide

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- npm or yarn

### Step 1: Clone/Download the Project
```bash
cd mini-banking-system
```

### Step 2: Database Setup

1. **Open MySQL Command Line or MySQL Workbench**

2. **Import the database schema**:
```sql
source database/banking.sql;
```

Or manually execute the contents of `database/banking.sql` in your MySQL client.

3. **Verify the database**:
```sql
USE mini_banking;
SHOW TABLES;
```

### Step 3: Backend Setup

1. **Navigate to server directory**:
```bash
cd server
```

2. **Install dependencies**:
```bash
npm install
```

3. **Create .env file** (in server directory):
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=mini_banking
PORT=5000
NODE_ENV=development
JWT_SECRET=mini_banking_secret_key_2024
```

4. **Start the server**:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

Server will run at: `http://localhost:5000`

### Step 4: Frontend Setup

1. **Open in Browser**:
   - Navigate to the `client` folder
   - Open any `.html` file in your web browser
   - Or use a local server (Python, Node, etc.)

2. **Using Python's Built-in Server**:
```bash
cd client
python -m http.server 8000
```

Then access: `http://localhost:8000`

## Demo Credentials

```
Username: admin
Password: admin123
```

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "user_id": 1,
    "username": "admin",
    "email": "admin@minibank.com",
    "role": "admin"
  }
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer {token}
```

### Customer Endpoints

#### Get All Customers
```http
GET /customers
Authorization: Bearer {token}
```

#### Get Customer by ID
```http
GET /customers/:id
Authorization: Bearer {token}
```

#### Create Customer
```http
POST /customers
Authorization: Bearer {token}
Content-Type: application/json

{
  "full_name": "John Doe",
  "mobile": "9876543210",
  "email": "john@example.com",
  "address": "123 Main Street",
  "date_of_birth": "1998-05-15",
  "gender": "Male"
}
```

#### Update Customer
```http
PUT /customers/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "full_name": "John Doe",
  "mobile": "9876543210",
  "email": "john@example.com",
  "address": "123 Main Street",
  "date_of_birth": "1998-05-15",
  "gender": "Male"
}
```

#### Delete Customer
```http
DELETE /customers/:id
Authorization: Bearer {token}
```

### Account Endpoints

#### Get All Accounts
```http
GET /accounts
Authorization: Bearer {token}
```

#### Get Account by ID
```http
GET /accounts/:id
Authorization: Bearer {token}
```

#### Get Accounts by Customer
```http
GET /accounts/customer/:customerId
Authorization: Bearer {token}
```

#### Create Account
```http
POST /accounts
Authorization: Bearer {token}
Content-Type: application/json

{
  "customer_id": 1,
  "account_type": "Savings",
  "opening_balance": 5000.00
}
```

### Transaction Endpoints

#### Get All Transactions
```http
GET /transactions
Authorization: Bearer {token}
```

#### Get Transactions by Account
```http
GET /transactions/account/:accountId
Authorization: Bearer {token}
```

#### Get Transaction Statistics
```http
GET /transactions/statistics/:accountId
Authorization: Bearer {token}
```

#### Deposit
```http
POST /transactions/deposit
Authorization: Bearer {token}
Content-Type: application/json

{
  "account_id": 1,
  "amount": 5000.00,
  "description": "ATM Deposit"
}
```

#### Withdraw
```http
POST /transactions/withdraw
Authorization: Bearer {token}
Content-Type: application/json

{
  "account_id": 1,
  "amount": 1000.00,
  "description": "Cash Withdrawal"
}
```

## Database Schema

### users Table
- `user_id` (INT, Primary Key)
- `username` (VARCHAR(50), Unique)
- `password` (VARCHAR(255))
- `email` (VARCHAR(100), Unique)
- `role` (VARCHAR(20))
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### customers Table
- `customer_id` (INT, Primary Key)
- `full_name` (VARCHAR(100))
- `mobile` (VARCHAR(15), Unique)
- `email` (VARCHAR(100), Unique)
- `address` (TEXT)
- `date_of_birth` (DATE)
- `gender` (VARCHAR(10))
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### accounts Table
- `account_id` (INT, Primary Key)
- `customer_id` (INT, Foreign Key)
- `account_type` (VARCHAR(20))
- `account_number` (VARCHAR(20), Unique)
- `opening_balance` (DECIMAL(15, 2))
- `current_balance` (DECIMAL(15, 2))
- `status` (VARCHAR(20))
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### transactions Table
- `transaction_id` (INT, Primary Key)
- `account_id` (INT, Foreign Key)
- `transaction_type` (VARCHAR(20))
- `amount` (DECIMAL(15, 2))
- `balance_after` (DECIMAL(15, 2))
- `description` (VARCHAR(255))
- `transaction_date` (TIMESTAMP)

## Testing with Postman

1. **Import Collection**:
   - Open Postman
   - Click `Import`
   - Select `postman/Mini Banking.postman_collection.json`

2. **Set Base Variables**:
   - After importing, go to `Variables` tab
   - Set `token` variable with the JWT token received from login

3. **Run Requests**:
   - Navigate to each folder (Authentication, Customers, Accounts, Transactions)
   - Click on each request and modify data as needed
   - Click `Send` to execute

## Key Features Explained

### Authentication System
- JWT-based authentication for secure API access
- Password hashing using bcryptjs
- Token expiration set to 24 hours

### Data Validation
- Email format validation
- Mobile number format validation (10-15 digits)
- Amount validation for transactions
- Account balance checks before withdrawal

### Error Handling
- Try-catch blocks for database operations
- Meaningful error messages for users
- HTTP status codes for API responses
- Database constraint violations handling

### Security Features
- SQL parameterized queries to prevent SQL injection
- Password hashing with salt
- JWT token verification
- CORS configuration

## Code Standards

This project follows these standards:

- **Clean Code**: Readable, well-structured code
- **Comments**: Meaningful comments explaining complex logic
- **Variable Naming**: Descriptive variable and function names
- **Async/Await**: Modern Promise handling
- **Error Handling**: Comprehensive try-catch blocks
- **DRY Principle**: Reusable functions and components
- **Separation of Concerns**: MVC architecture

## Common Issues & Solutions

### Issue: "Cannot connect to database"
**Solution**: 
- Verify MySQL is running
- Check DB credentials in .env file
- Ensure database schema is imported

### Issue: "CORS error in browser"
**Solution**:
- Check CORS settings in app.js
- Ensure frontend and backend URLs match

### Issue: "JWT token expired"
**Solution**:
- Login again to get a new token
- Token expires after 24 hours

### Issue: "Port 5000 already in use"
**Solution**:
- Change PORT in .env file
- Or close application using that port

## Learning Outcomes

After completing this project, you'll understand:

1. **Full-Stack Development**: Integration of frontend and backend
2. **Database Design**: Relational database design and normalization
3. **RESTful APIs**: Creating and consuming REST endpoints
4. **Authentication**: JWT and session management
5. **Frontend Frameworks**: Bootstrap and responsive design
6. **Backend Frameworks**: Express.js and middleware
7. **Form Validation**: Client and server-side validation
8. **Error Handling**: Comprehensive error management
9. **Database Transactions**: ACID properties in banking operations
10. **Security**: Password hashing, SQL injection prevention, CORS

## Future Enhancements

- User roles and permissions system
- Email notifications for transactions
- Transaction receipts/statements
- Advanced search and filtering
- Data export to CSV/PDF
- Multi-factor authentication
- Mobile application
- Advanced analytics dashboard
- Rate limiting and throttling
- Database backup automation

## File Size Notes

The entire project structure is designed to be beginner-friendly with modular components that can be extended and modified for learning purposes.

## Support & Contribution

This is an educational project for BCA students. Feel free to:
- Modify and customize as per your requirements
- Add new features and improvements
- Report issues and bugs
- Contribute enhancements

## License

MIT License - Feel free to use for educational purposes

## Version

**v1.0.0** - Initial Release

---

**Created for**: BCA First Year Students  
**Last Updated**: 2024  
**Author**: Educational Project Template  

For more information and updates, refer to the inline code comments and API documentation.
