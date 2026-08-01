# API Documentation

Complete API reference for Mini Banking Management System.

## Base URL

```
http://localhost:5000/api
```

## Authentication

All endpoints (except login) require JWT token in Authorization header:

```
Authorization: Bearer <token>
```

## Response Format

All API responses follow this format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

## HTTP Status Codes

- `200` - OK: Request successful
- `201` - Created: Resource created successfully
- `400` - Bad Request: Invalid input or validation error
- `401` - Unauthorized: Missing or invalid token
- `403` - Forbidden: Access denied
- `404` - Not Found: Resource not found
- `500` - Internal Server Error: Server error

---

## Authentication APIs

### 1. Login

**Endpoint**: `POST /auth/login`

**Authentication**: None required

**Request Body**:
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response**:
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

**Error Cases**:
- `401` - User not found
- `401` - Invalid password
- `400` - Username and password required

---

### 2. Get Current User

**Endpoint**: `GET /auth/me`

**Authentication**: Required (Bearer token)

**Response**:
```json
{
  "success": true,
  "user": {
    "user_id": 1,
    "username": "admin",
    "email": "admin@minibank.com",
    "role": "admin"
  }
}
```

---

## Customer APIs

### 1. Get All Customers

**Endpoint**: `GET /customers`

**Authentication**: Required

**Query Parameters**: None

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "customer_id": 1,
      "full_name": "Rajesh Kumar",
      "mobile": "9876543210",
      "email": "rajesh.kumar@email.com",
      "address": "123 Main Street, New Delhi",
      "date_of_birth": "1995-03-15",
      "gender": "Male",
      "account_count": 2,
      "total_balance": 200000.00,
      "created_at": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 2. Get Customer by ID

**Endpoint**: `GET /customers/:id`

**Authentication**: Required

**URL Parameters**:
- `id` (integer) - Customer ID

**Response**:
```json
{
  "success": true,
  "data": {
    "customer_id": 1,
    "full_name": "Rajesh Kumar",
    "mobile": "9876543210",
    "email": "rajesh.kumar@email.com",
    "address": "123 Main Street, New Delhi",
    "date_of_birth": "1995-03-15",
    "gender": "Male",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Cases**:
- `404` - Customer not found

---

### 3. Create Customer

**Endpoint**: `POST /customers`

**Authentication**: Required

**Request Body**:
```json
{
  "full_name": "John Doe",
  "mobile": "9876543215",
  "email": "john.doe@email.com",
  "address": "456 Park Avenue, Mumbai",
  "date_of_birth": "1998-05-15",
  "gender": "Male"
}
```

**Required Fields**:
- `full_name` - Customer name (string)
- `mobile` - Phone number (string, 10-15 digits)
- `email` - Email address (valid email format)
- `address` - Physical address (string)

**Optional Fields**:
- `date_of_birth` - Date in YYYY-MM-DD format
- `gender` - Male, Female, or Other

**Response**:
```json
{
  "success": true,
  "message": "Customer created successfully",
  "data": {
    "customer_id": 6,
    "full_name": "John Doe",
    "mobile": "9876543215",
    "email": "john.doe@email.com",
    "address": "456 Park Avenue, Mumbai",
    "date_of_birth": "1998-05-15",
    "gender": "Male"
  }
}
```

**Error Cases**:
- `400` - Required fields missing
- `400` - Email already exists
- `400` - Mobile number already exists
- `400` - Invalid email format

---

### 4. Update Customer

**Endpoint**: `PUT /customers/:id`

**Authentication**: Required

**URL Parameters**:
- `id` (integer) - Customer ID

**Request Body**: Same as Create Customer

**Response**: Updated customer object

**Error Cases**:
- `404` - Customer not found
- `400` - Email/Mobile already exists (excluding current customer)
- `400` - Invalid input data

---

### 5. Delete Customer

**Endpoint**: `DELETE /customers/:id`

**Authentication**: Required

**URL Parameters**:
- `id` (integer) - Customer ID

**Response**:
```json
{
  "success": true,
  "message": "Customer deleted successfully"
}
```

**Error Cases**:
- `404` - Customer not found

---

## Account APIs

### 1. Get All Accounts

**Endpoint**: `GET /accounts`

**Authentication**: Required

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "account_id": 1,
      "customer_id": 1,
      "account_type": "Savings",
      "account_number": "ACC001001",
      "opening_balance": 50000.00,
      "current_balance": 75000.00,
      "status": "active",
      "full_name": "Rajesh Kumar",
      "email": "rajesh.kumar@email.com",
      "mobile": "9876543210",
      "created_at": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 2. Get Account by ID

**Endpoint**: `GET /accounts/:id`

**Authentication**: Required

**URL Parameters**:
- `id` (integer) - Account ID

**Response**:
```json
{
  "success": true,
  "data": {
    "account_id": 1,
    "customer_id": 1,
    "account_type": "Savings",
    "account_number": "ACC001001",
    "opening_balance": 50000.00,
    "current_balance": 75000.00,
    "status": "active",
    "full_name": "Rajesh Kumar",
    "email": "rajesh.kumar@email.com",
    "mobile": "9876543210",
    "address": "123 Main Street, New Delhi"
  }
}
```

---

### 3. Get Accounts by Customer

**Endpoint**: `GET /accounts/customer/:customerId`

**Authentication**: Required

**URL Parameters**:
- `customerId` (integer) - Customer ID

**Response**: Array of accounts for the customer

---

### 4. Create Account

**Endpoint**: `POST /accounts`

**Authentication**: Required

**Request Body**:
```json
{
  "customer_id": 1,
  "account_type": "Savings",
  "opening_balance": 5000.00
}
```

**Required Fields**:
- `customer_id` - Customer ID (integer)
- `account_type` - Savings or Current (string)

**Optional Fields**:
- `opening_balance` - Initial balance (decimal, default 0.00)

**Response**:
```json
{
  "success": true,
  "message": "Account created successfully",
  "data": {
    "account_id": 7,
    "account_number": "ACC001007",
    "customer_id": 1,
    "account_type": "Savings",
    "opening_balance": 5000.00
  }
}
```

**Error Cases**:
- `400` - Customer ID and account type required
- `404` - Customer not found
- `400` - Invalid account type
- `400` - Negative opening balance

---

## Transaction APIs

### 1. Get All Transactions

**Endpoint**: `GET /transactions`

**Authentication**: Required

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "transaction_id": 1,
      "account_id": 1,
      "transaction_type": "Deposit",
      "amount": 10000.00,
      "balance_after": 60000.00,
      "description": "ATM Deposit",
      "transaction_date": "2024-01-15T10:30:00.000Z",
      "account_number": "ACC001001",
      "full_name": "Rajesh Kumar",
      "mobile": "9876543210"
    }
  ]
}
```

---

### 2. Get Transactions by Account

**Endpoint**: `GET /transactions/account/:accountId`

**Authentication**: Required

**URL Parameters**:
- `accountId` (integer) - Account ID

**Response**: Array of transactions for the account

---

### 3. Get Transaction Statistics

**Endpoint**: `GET /transactions/statistics/:accountId`

**Authentication**: Required

**URL Parameters**:
- `accountId` (integer) - Account ID

**Response**:
```json
{
  "success": true,
  "data": {
    "total_transactions": 9,
    "total_deposits": 5,
    "total_withdrawals": 4,
    "total_deposit_amount": 50000.00,
    "total_withdrawal_amount": 12000.00
  }
}
```

---

### 4. Deposit

**Endpoint**: `POST /transactions/deposit`

**Authentication**: Required

**Request Body**:
```json
{
  "account_id": 1,
  "amount": 5000.00,
  "description": "ATM Deposit"
}
```

**Required Fields**:
- `account_id` - Account ID (integer)
- `amount` - Deposit amount (decimal, > 0)

**Optional Fields**:
- `description` - Transaction description (string)

**Response**:
```json
{
  "success": true,
  "message": "Deposit recorded successfully",
  "data": {
    "transaction_id": 10,
    "transaction_type": "Deposit",
    "amount": 5000.00,
    "balance_after": 80000.00,
    "description": "ATM Deposit"
  }
}
```

**Error Cases**:
- `400` - Account ID and amount required
- `400` - Invalid amount (negative or zero)
- `404` - Account not found
- `400` - Account is not active

---

### 5. Withdraw

**Endpoint**: `POST /transactions/withdraw`

**Authentication**: Required

**Request Body**:
```json
{
  "account_id": 1,
  "amount": 1000.00,
  "description": "Cash Withdrawal"
}
```

**Required Fields**:
- `account_id` - Account ID (integer)
- `amount` - Withdrawal amount (decimal, > 0)

**Optional Fields**:
- `description` - Transaction description (string)

**Response**:
```json
{
  "success": true,
  "message": "Withdrawal recorded successfully",
  "data": {
    "transaction_id": 11,
    "transaction_type": "Withdrawal",
    "amount": 1000.00,
    "balance_after": 79000.00,
    "description": "Cash Withdrawal"
  }
}
```

**Error Cases**:
- `400` - Account ID and amount required
- `400` - Invalid amount (negative or zero)
- `404` - Account not found
- `400` - Account is not active
- `400` - Insufficient balance in account

---

## Example Usage with curl

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### Get Customers
```bash
curl -X GET http://localhost:5000/api/customers \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create Customer
```bash
curl -X POST http://localhost:5000/api/customers \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "full_name":"Jane Smith",
    "mobile":"9876543220",
    "email":"jane@email.com",
    "address":"789 Oak Street"
  }'
```

### Deposit Money
```bash
curl -X POST http://localhost:5000/api/transactions/deposit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "account_id":1,
    "amount":5000,
    "description":"Bank Transfer"
  }'
```

---

## Rate Limiting

Currently, there is no rate limiting. Implement rate limiting in production.

## CORS

CORS is enabled for development. Configure `CORS_ORIGIN` in `.env` for production.

## Security Notes

1. **Passwords**: Always hash passwords before storage
2. **Tokens**: Token expires after 24 hours
3. **SQL Injection**: All queries use parameterized statements
4. **Validation**: All inputs are validated on server-side
5. **HTTPS**: Use HTTPS in production

---

## Error Code Reference

| Code | Message | Solution |
|------|---------|----------|
| 400 | Required fields missing | Check all required fields are provided |
| 400 | Email already exists | Use a different email address |
| 400 | Mobile number already exists | Use a different mobile number |
| 400 | Invalid email format | Provide valid email |
| 400 | Invalid mobile format | Provide 10-15 digit mobile number |
| 400 | Insufficient balance | Withdraw less amount or deposit first |
| 401 | Invalid credentials | Check username and password |
| 401 | Invalid or expired token | Login again to get new token |
| 404 | Customer not found | Verify customer ID is correct |
| 404 | Account not found | Verify account ID is correct |
| 500 | Database error | Check database connection |

---

## Pagination

Future enhancement: Implement pagination for list endpoints (customers, accounts, transactions).

## Filtering

Future enhancement: Implement filtering by date range, transaction type, status, etc.

---

**Last Updated**: 2024  
**API Version**: 1.0.0
