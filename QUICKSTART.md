# MediVault Quick Start Guide

## Prerequisites Checklist
- [ ] Node.js installed (v14 or higher) - Check: `node --version`
- [ ] MongoDB installed and running OR MongoDB Atlas account
- [ ] Terminal/Command Prompt ready

## Step-by-Step Instructions

### Step 1: Install Dependencies

**Backend Dependencies:**
```bash
cd backend
npm install
```

**Frontend Dependencies:**
```bash
cd ../frontend
npm install
```

**Or install both at once from root:**
```bash
npm install
cd frontend && npm install
```

### Step 2: Configure Environment Variables

Create `backend/.env` file with the following content:

**For Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/medivault
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345
PORT=5000
```

**For MongoDB Atlas:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/medivault
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345
PORT=5000
```

**Note:** Replace `username` and `password` with your MongoDB Atlas credentials.

### Step 3: Start MongoDB (If Using Local MongoDB)

**Windows:**
- MongoDB should start automatically as a Windows service
- Or manually: Open Services and start "MongoDB" service
- Or run: `mongod --dbpath "C:\data\db"`

**macOS/Linux:**
```bash
brew services start mongodb-community
# OR
mongod --dbpath /usr/local/var/mongodb
```

**Verify MongoDB is running:**
- Check if port 27017 is listening
- Or try connecting: `mongosh` or `mongo`

### Step 4: Start the Backend Server

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Expected Output:**
```
MongoDB connected successfully
Server running on port 5000
```

**If you see errors:**
- Check MongoDB is running
- Verify `.env` file exists in `backend/` directory
- Check if port 5000 is already in use

### Step 5: Start the Frontend Server

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view medivault-frontend in the browser.
  Local:            http://localhost:3000
```

**Note:** The browser should open automatically. If not, navigate to `http://localhost:3000`

### Step 6: Test the Application

#### 6.1 Register a Patient Account
1. Go to `http://localhost:3000`
2. Click "Register here"
3. Fill in:
   - Name: Your Name
   - Email: patient@example.com
   - Role: Patient
   - Date of Birth: Select a date
   - Blood Type: Select your blood type
   - Password: (at least 6 characters)
4. Click "Register"
5. You'll be redirected to the dashboard

#### 6.2 Register a Doctor Account
1. Logout (if logged in)
2. Go to `/register`
3. Fill in:
   - Name: Doctor Name
   - Email: doctor@example.com
   - Role: Doctor
   - Specialization: e.g., "Cardiology"
   - License Number: e.g., "MD12345"
   - Hospital: e.g., "City Hospital"
   - Password: (at least 6 characters)
4. Click "Register"

#### 6.3 Test Patient Features
- View Dashboard (health summary, appointments, alerts)
- Go to "Access Control" - Grant access to a doctor
- Go to "QR Code" - Generate and download your QR code
- View health alerts on dashboard

#### 6.4 Test Doctor Features
- Login as doctor
- Go to "Patients" - View patients who granted access
- Click "View Records" on a patient
- Go to "QR Scanner" - Scan a patient's QR code

## Troubleshooting

### Problem: MongoDB Connection Error

**Solution:**
1. Verify MongoDB is running:
   ```bash
   # Windows: Check Services
   # Or try: mongosh
   ```

2. Check connection string in `backend/.env`
3. For MongoDB Atlas: Ensure your IP is whitelisted

### Problem: Port Already in Use

**Solution:**
1. Change port in `backend/.env`:
   ```env
   PORT=5001
   ```

2. Update `frontend/src/services/api.js`:
   ```javascript
   const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';
   ```

3. Restart both servers

### Problem: Frontend Won't Start

**Solution:**
1. Delete `frontend/node_modules` and `frontend/package-lock.json`
2. Run `npm install` again in frontend directory
3. Try `npm start` again

### Problem: CORS Errors

**Solution:**
- Ensure backend is running on port 5000
- Ensure frontend is running on port 3000
- Check `backend/server.js` has CORS enabled (already configured)

### Problem: Module Not Found

**Solution:**
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## Quick Commands Reference

```bash
# Install all dependencies
npm install
cd frontend && npm install

# Start backend (Terminal 1)
cd backend && npm run dev

# Start frontend (Terminal 2)
cd frontend && npm start

# Check if servers are running
netstat -ano | findstr ":5000 :3000"  # Windows
lsof -i :5000 -i :3000                # macOS/Linux
```

## Access Points

- **Frontend Application:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health

## Next Steps After Running

1. Create test accounts (patient and doctor)
2. Grant doctor access from patient account
3. Create some medical records (as doctor)
4. Test QR code generation and scanning
5. Explore health alerts and insights

## Need Help?

- Check `SETUP.md` for detailed setup instructions
- Check `README.md` for project overview
- Check `FEATURES.md` for feature documentation

