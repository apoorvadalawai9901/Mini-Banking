# Quick Start Guide - Mini Banking System

Get the system running in 5 minutes!

## Prerequisites (Must Have)

✅ Node.js installed: https://nodejs.org/  
✅ MySQL installed: https://dev.mysql.com/  
✅ A code editor (VS Code recommended)

## Fast Setup (5 Minutes)

### Step 1: Database (1 minute)

1. Open MySQL command line or MySQL Workbench
2. Copy and paste the contents of `database/banking.sql`
3. Execute the script

```sql
-- Quick test to verify
USE mini_banking;
SHOW TABLES;
```

### Step 2: Backend (2 minutes)

```bash
cd server

# Install dependencies
npm install

# Create .env file with this content:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=
# DB_NAME=mini_banking
# PORT=5000
# NODE_ENV=development
# JWT_SECRET=mini_banking_secret_key_2024

# Start server
npm start

# You should see: "Database connected successfully"
```

### Step 3: Frontend (1 minute)

**Option 1: Direct (Easiest)**
- Open `client/login.html` directly in browser

**Option 2: Local Server**
```bash
cd client
python -m http.server 8000
# Open browser: http://localhost:8000
```

### Step 4: Login (1 minute)

```
Username: admin
Password: admin123
```

Click Login → Dashboard should load ✅

## What You Can Do Now

1. **Dashboard** - View statistics
2. **Customers** - Add, edit, delete customers
3. **Accounts** - Create accounts for customers
4. **Transactions** - Deposit and withdraw money
5. **View History** - See all transactions

## Project Files Overview

| File | Purpose |
|------|---------|
| `server/app.js` | Main backend file |
| `server/controllers/` | Business logic |
| `server/models/` | Database operations |
| `server/routes/` | API endpoints |
| `client/login.html` | Login page |
| `client/dashboard.html` | Main dashboard |
| `client/js/api.js` | Frontend API calls |
| `database/banking.sql` | Database schema |

## Common Issues & Quick Fixes

### "Cannot connect to database"
```bash
# Check MySQL is running
mysql -u root -p
# If works, MySQL is fine. Check .env file credentials
```

### "Port 5000 already in use"
```bash
# Change in .env:
PORT=3000
# Restart server
```

### "CORS error in browser"
- Ensure backend is running on http://localhost:5000
- Check you're accessing frontend on http://localhost:8000

### "login.html doesn't load"
- Use direct file path: `file:///path/to/client/login.html`
- Or use Python server: `python -m http.server 8000`

## Database Credentials in Demo

**User Table**:
- Username: admin
- Password: admin123

**Sample Customers**:
- 5 pre-created customers in database
- Ready to create accounts and transactions

## Testing APIs (Optional)

```bash
# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# Get customers (replace TOKEN with actual token from login)
curl -X GET http://localhost:5000/api/customers \
  -H "Authorization: Bearer TOKEN"
```

## Next Steps

After initial setup:

1. **Explore Code** - Read comments in source files
2. **Modify Styles** - Edit `client/css/style.css`
3. **Add Features** - Extend the controllers
4. **Use Postman** - Import `postman/Mini Banking.postman_collection.json`

## File Locations

```
Mini-Banking/
├── server/           ← Backend (Node.js)
├── client/           ← Frontend (HTML/CSS/JS)
├── database/         ← Database schema
└── README.md         ← Full documentation
```

## Key Endpoints

```
POST   /api/auth/login              # Login
GET    /api/customers               # List customers
POST   /api/customers               # Add customer
GET    /api/accounts                # List accounts
POST   /api/accounts                # Create account
POST   /api/transactions/deposit    # Deposit money
POST   /api/transactions/withdraw   # Withdraw money
GET    /api/transactions            # List transactions
```

## Terminal Commands Reference

```bash
# Start backend
cd server && npm start

# Start frontend (Python)
cd client && python -m http.server 8000

# Check if ports are open
curl http://localhost:5000/api/health      # Backend
curl http://localhost:8000/login.html      # Frontend

# Install new packages
npm install package_name

# Update packages
npm update
```

## Success Indicators

✅ Backend shows "Database connected successfully"  
✅ Login page loads in browser  
✅ Can login with admin credentials  
✅ Dashboard shows statistics  
✅ Can create customers  
✅ Can create accounts  
✅ Can record transactions  

## Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers supported

## Performance Tips

1. Use Chrome DevTools (F12) to debug
2. Check Console tab for JavaScript errors
3. Check Network tab to see API calls
4. Use Postman to test APIs independently

## Code Quality

This project includes:
- ✅ Input validation
- ✅ Error handling
- ✅ SQL injection prevention
- ✅ Password hashing
- ✅ JWT authentication
- ✅ CORS configuration
- ✅ Responsive design
- ✅ Clean code comments

## Learning Path

1. **Beginner** - Run the system, create customers
2. **Intermediate** - Read the source code, understand MVC
3. **Advanced** - Modify features, add new modules
4. **Expert** - Deploy to production, scale database

## Troubleshooting Checklist

Before asking for help, verify:

- [ ] Node.js is installed: `node --version`
- [ ] npm is installed: `npm --version`
- [ ] MySQL is running: `mysql -u root -p`
- [ ] Database created: `SHOW DATABASES;`
- [ ] Backend installed dependencies: `cd server && npm install`
- [ ] .env file created in server directory
- [ ] Backend running without errors: `npm start`
- [ ] Frontend accessible in browser
- [ ] Can login with demo credentials

## Need More Help?

1. **Full Setup Guide**: See `SETUP.md`
2. **API Documentation**: See `API_DOCUMENTATION.md`
3. **Code Comments**: Check inline comments in code
4. **README**: See `README.md` for full documentation

---

**That's it! You're ready to go!** 🚀

Questions? Check the documentation files or review the code comments.

Happy Learning! 📚
