# Mini Banking System - Setup Guide

Complete step-by-step guide to set up and run the Mini Banking Management System.

## Prerequisites

Before starting, ensure you have the following installed:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

3. **MySQL Server** (v5.7 or higher)
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Verify installation: `mysql --version`

4. **Git** (optional, for cloning)
   - Download from: https://git-scm.com/

## Installation Steps

### Step 1: Database Setup (MySQL)

#### Option A: Using MySQL Command Line

1. **Open MySQL Command Line**:
   ```bash
   mysql -u root -p
   ```
   - Enter your MySQL password (leave blank if none)

2. **Create Database**:
   ```sql
   CREATE DATABASE mini_banking;
   USE mini_banking;
   ```

3. **Import Schema**:
   - Save the following path: `database/banking.sql`
   - Run: `source /path/to/database/banking.sql;`

4. **Verify Tables**:
   ```sql
   SHOW TABLES;
   SELECT COUNT(*) FROM users;
   SELECT COUNT(*) FROM customers;
   SELECT COUNT(*) FROM accounts;
   SELECT COUNT(*) FROM transactions;
   ```

#### Option B: Using MySQL Workbench

1. **Open MySQL Workbench**
2. **Create new connection** to your MySQL server
3. **Create Database**:
   - Right-click `Databases`
   - Select `Create Schema`
   - Name it `mini_banking`
4. **Import SQL Script**:
   - File → Open SQL Script
   - Select `database/banking.sql`
   - Click `Execute`

#### Option C: Using phpMyAdmin

1. **Open phpMyAdmin** (http://localhost/phpmyadmin)
2. **Create Database**:
   - Click `New`
   - Enter database name: `mini_banking`
   - Click `Create`
3. **Import SQL**:
   - Select `mini_banking` database
   - Click `Import` tab
   - Choose `database/banking.sql`
   - Click `Go`

### Step 2: Backend Setup

1. **Navigate to Server Directory**:
   ```bash
   cd server
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```
   This will install:
   - express
   - mysql2
   - cors
   - dotenv
   - bcryptjs
   - jsonwebtoken
   - nodemon (development only)

3. **Create Environment File**:
   - Copy `.env.example` to `.env`
   - Or create `.env` file with content:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=mini_banking
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=mini_banking_secret_key_2024
   CORS_ORIGIN=http://localhost:5000
   ```

4. **Update MySQL Credentials** (if needed):
   - Edit `.env` file
   - Change `DB_USER`, `DB_PASSWORD`, `DB_HOST` if different
   - Example:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password_here
   DB_NAME=mini_banking
   ```

5. **Start Server**:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   **Expected Output**:
   ```
   ===================================
   Mini Banking System Server
   ===================================
   Environment: development
   Server running at: http://localhost:5000
   ===================================
   ✓ Database connected successfully
   ```

### Step 3: Frontend Setup

#### Option A: Direct File Access (Simple)

1. **Open File**:
   - Navigate to `client/` folder
   - Right-click on `login.html`
   - Select "Open with" → Browser
   - Or drag and drop to browser window

#### Option B: Local Server with Python

1. **Open Terminal** in `client` directory:
   ```bash
   cd client
   ```

2. **Start Python Server**:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2 (if Python 3 not available)
   python -m SimpleHTTPServer 8000
   ```

3. **Access in Browser**:
   ```
   http://localhost:8000
   ```

#### Option C: Local Server with Node.js

1. **Install http-server** (one-time):
   ```bash
   npm install -g http-server
   ```

2. **Start Server** from `client` directory:
   ```bash
   cd client
   http-server -p 8000
   ```

3. **Access in Browser**:
   ```
   http://localhost:8000
   ```

#### Option D: Using VS Code Live Server

1. **Install Extension**:
   - Open VS Code
   - Extensions → Search "Live Server"
   - Click Install

2. **Run**:
   - Right-click on `login.html`
   - Select "Open with Live Server"
   - Browser will open automatically

## Verification

### Check Backend

Open a new terminal and run:

```bash
curl http://localhost:5000/api/health
```

Expected Response:
```json
{
  "success": true,
  "message": "Server is running",
  "environment": "development"
}
```

### Check Frontend

Open browser and navigate to:
- `http://localhost:8000/login.html` (or your chosen port)

You should see the login page with Mini Banking logo.

### Test Login

1. **Credentials**:
   ```
   Username: admin
   Password: admin123
   ```

2. **Login Steps**:
   - Enter username and password
   - Click "Login"
   - You should be redirected to dashboard

## Troubleshooting

### Issue: Database Connection Error

**Error Message**: "Cannot connect to database"

**Solutions**:
1. Verify MySQL is running
   ```bash
   mysql -u root -p
   ```

2. Check `.env` file credentials
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=mini_banking
   ```

3. Verify database exists
   ```sql
   SHOW DATABASES;
   ```

### Issue: Port 5000 Already in Use

**Error Message**: "EADDRINUSE: address already in use :::5000"

**Solutions**:
1. Change port in `.env`:
   ```env
   PORT=3000
   ```

2. Or kill process using the port:
   ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   
   # Mac/Linux
   lsof -ti:5000 | xargs kill -9
   ```

### Issue: CORS Error in Browser

**Error Message**: "Access to XMLHttpRequest blocked by CORS policy"

**Solutions**:
1. Ensure backend is running
2. Check CORS origin in `app.js`:
   ```javascript
   cors({
       origin: 'http://localhost:8000',
       credentials: true
   })
   ```

### Issue: npm install fails

**Error Message**: "npm ERR!"

**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: MySQL import fails

**Error Message**: "Error at line X"

**Solutions**:
1. Delete and recreate database
   ```sql
   DROP DATABASE mini_banking;
   CREATE DATABASE mini_banking;
   USE mini_banking;
   ```

2. Check file path is correct
3. Use MySQL Workbench instead of command line

## First Time User Checklist

- [ ] Node.js installed and verified
- [ ] MySQL installed and running
- [ ] Database created and schema imported
- [ ] `.env` file created in `server/` directory
- [ ] Dependencies installed (`npm install`)
- [ ] Backend server started (`npm start`)
- [ ] Frontend accessible in browser
- [ ] Can login with demo credentials
- [ ] Can view dashboard with statistics
- [ ] Can create customer
- [ ] Can create account
- [ ] Can deposit/withdraw money

## Running Both Frontend & Backend

### Terminal 1 (Backend):
```bash
cd server
npm start
```

### Terminal 2 (Frontend - optional, if not using direct file access):
```bash
cd client
python -m http.server 8000
```

### Access:
- **Frontend**: http://localhost:8000 (or file directly)
- **Backend**: http://localhost:5000/api
- **Login Page**: http://localhost:8000/login.html

## Development vs Production

### Development (Current Setup)
```env
NODE_ENV=development
```
- Detailed error messages
- CORS enabled for localhost
- Auto-reload with nodemon

### Production Preparation

1. **Update .env**:
   ```env
   NODE_ENV=production
   CORS_ORIGIN=your_production_domain
   ```

2. **Build Frontend** (if needed):
   - Minify CSS and JavaScript
   - Optimize images

3. **Database Backup**:
   ```bash
   mysqldump -u root -p mini_banking > backup.sql
   ```

## Next Steps

After successful setup:

1. **Explore the Code**:
   - Read the inline comments
   - Understand the MVC architecture
   - Review the database schema

2. **Experiment**:
   - Modify customer forms
   - Add new validation rules
   - Create new features

3. **Test with Postman**:
   - Import the Postman collection
   - Test all API endpoints
   - Understand request/response format

4. **Learn**:
   - Review error handling
   - Understand JWT authentication
   - Study database relationships

## Additional Resources

- **Express.js Documentation**: https://expressjs.com/
- **MySQL Documentation**: https://dev.mysql.com/doc/
- **Bootstrap 5 Documentation**: https://getbootstrap.com/docs/5.0/
- **JavaScript MDN**: https://developer.mozilla.org/en-US/docs/Web/JavaScript/

## Support

If you encounter any issues:

1. Check the troubleshooting section
2. Review error messages carefully
3. Check console logs (F12 in browser)
4. Review browser console for JavaScript errors
5. Check server terminal for backend errors

## Success!

Once everything is set up and running:
- You have a fully functional banking system
- You can practice full-stack development
- You have a portfolio project to showcase

**Happy Learning!**
