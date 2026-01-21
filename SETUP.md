# MediVault Setup Guide

## Prerequisites

1. **Node.js** (v14 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **MongoDB**
   - Option 1: Install MongoDB locally from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Option 2: Use MongoDB Atlas (cloud) - free tier available at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

## Installation Steps

### 1. Clone or Download the Project

Navigate to the project directory:
```bash
cd Medivault
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

Or install all at once from root:
```bash
npm install
cd frontend && npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cd backend
touch .env  # On Windows: type nul > .env
```

Add the following content to `backend/.env`:

```env
# MongoDB Connection String
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/medivault

# For MongoDB Atlas (replace with your connection string):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/medivault

# JWT Secret Key (change this to a secure random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345

# Server Port
PORT=5000
```

**Important**: 
- Replace `your-super-secret-jwt-key-change-this-in-production-12345` with a strong random string
- For MongoDB Atlas, replace the connection string with your actual credentials

### 5. Start MongoDB (if using local installation)

**Windows:**
```bash
# MongoDB should start automatically as a service
# Or start manually:
"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe" --dbpath="C:\data\db"
```

**macOS/Linux:**
```bash
# Using Homebrew (macOS):
brew services start mongodb-community

# Or manually:
mongod --dbpath /usr/local/var/mongodb
```

### 6. Start the Backend Server

From the `backend` directory:
```bash
npm run dev
```

Or from the root directory:
```bash
npm run dev
```

The backend should start on `http://localhost:5000`

### 7. Start the Frontend Development Server

Open a new terminal window and navigate to the `frontend` directory:
```bash
cd frontend
npm start
```

Or from root:
```bash
npm run client
```

The frontend should start on `http://localhost:3000` and open automatically in your browser.

## Testing the Application

### 1. Register a Patient Account

1. Go to `http://localhost:3000`
2. Click "Register here" or navigate to `/register`
3. Fill in the form:
   - Name: Your name
   - Email: your.email@example.com
   - Role: Patient
   - Date of Birth: Select a date
   - Blood Type: Select your blood type
   - Password: (at least 6 characters)
4. Click "Register"

### 2. Register a Doctor Account

1. Logout if logged in
2. Go to `/register`
3. Fill in the form:
   - Name: Doctor Name
   - Email: doctor@example.com
   - Role: Doctor
   - Specialization: e.g., "Cardiology"
   - License Number: e.g., "MD12345"
   - Hospital: e.g., "City Hospital"
   - Password: (at least 6 characters)
4. Click "Register"

### 3. Test Features

**As a Patient:**
- View dashboard with health summary
- Grant access to doctors (Access Control page)
- Generate and download QR code
- View health alerts

**As a Doctor:**
- View patients who granted access
- View patient records
- Scan QR codes (QR Scanner page)

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongoDB connection error"**

1. Verify MongoDB is running:
   ```bash
   # Check if MongoDB is running
   # Windows: Check Services
   # macOS/Linux: ps aux | grep mongod
   ```

2. Check your connection string in `.env`
3. For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use

**Error: "Port 5000 already in use"**

Change the PORT in `backend/.env`:
```env
PORT=5001
```

And update `frontend/src/services/api.js`:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';
```

### CORS Errors

If you see CORS errors, ensure:
1. Backend is running on port 5000
2. Frontend is running on port 3000
3. CORS is enabled in `backend/server.js` (already configured)

### Module Not Found Errors

Run `npm install` again in both `backend` and `frontend` directories.

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production` in `.env`
2. Use a strong, random `JWT_SECRET`
3. Use MongoDB Atlas or a secure MongoDB instance
4. Build the frontend: `cd frontend && npm run build`
5. Serve the frontend build folder using a web server (nginx, Apache, etc.)
6. Use PM2 or similar for process management

## Support

For issues or questions, check the main README.md file or review the code comments.

