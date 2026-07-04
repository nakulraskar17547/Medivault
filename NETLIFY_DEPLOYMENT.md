# MediVault Netlify Deployment Guide

## 🚀 Complete Deployment Steps

### Part 1: Deploy Backend (Render - Free)

**Why separate backend?** Netlify is great for frontend, but you need a separate service for the Node.js backend.

#### Step 1.1: Setup MongoDB Atlas (Free)
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up / Login
3. Create a **FREE** cluster
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/medivault`)
6. Save this for later!

#### Step 1.2: Deploy Backend to Render
1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect to your GitHub repository: `nakulraskar17547/Medivault`
5. Configure:
   - **Name**: `medivault-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`

6. Add Environment Variables (click "Advanced"):
   ```
   MONGODB_URI=your-mongodb-atlas-connection-string
   JWT_SECRET=medivault-super-secret-jwt-key-change-in-production-2024
   PORT=5000
   OPENROUTER_API_KEY=your-openrouter-api-key-here
   ```

7. Click "Create Web Service"
8. Wait for deployment (5-10 minutes)
9. **Copy the backend URL** (e.g., `https://medivault-backend.onrender.com`)

---

### Part 2: Update Frontend for Production

#### Step 2.1: Update API Base URL
You need to update the frontend to use the deployed backend URL.

**Option A: Using Environment Variable (Recommended)**

1. Create `frontend/.env.production`:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com/api
   ```

2. Update `frontend/src/services/api.js` to use:
   ```javascript
   const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
   ```

**Option B: Direct Update**
Update all `http://localhost:5000` to your Render backend URL in these files:
- `frontend/src/services/api.js`
- `frontend/src/pages/AIChatbot.js`
- Any other files with API calls

---

### Part 3: Deploy Frontend to Netlify

#### Step 3.1: Prepare Repository
1. Make sure all changes are committed:
   ```bash
   git add .
   git commit -m "Prepare for Netlify deployment"
   git push origin main
   ```

#### Step 3.2: Deploy on Netlify
1. Go to https://app.netlify.com
2. Sign up / Login with GitHub
3. Click "Add new site" → "Import an existing project"
4. Choose GitHub
5. Select your repository: `nakulraskar17547/Medivault`
6. Configure build settings:
   - **Base directory**: `frontend`
   - **Build command**: `npm install && npm run build`
   - **Publish directory**: `frontend/build`
   - **Node version**: `18`

7. Add Environment Variable:
   - Key: `REACT_APP_API_URL`
   - Value: `https://your-backend-url.onrender.com/api`

8. Click "Deploy site"

#### Step 3.3: Custom Domain (Optional)
1. Once deployed, click "Domain settings"
2. Add custom domain or use the free `.netlify.app` domain
3. Example: `medivault.netlify.app`

---

## ✅ Verification Steps

### Test Backend
1. Open: `https://your-backend.onrender.com/api/health`
2. Should see: `{"status":"OK","message":"MediVault API is running"}`

### Test Frontend
1. Open your Netlify URL
2. Try to register a new account
3. Login
4. Test all features

---

## 🔧 Common Issues & Solutions

### Issue 1: Frontend can't connect to backend
**Solution**: Make sure CORS is enabled in backend and API URL is correct

### Issue 2: "Mixed Content" error
**Solution**: Both frontend and backend must use HTTPS (Netlify and Render provide this automatically)

### Issue 3: Build fails on Netlify
**Solution**: 
- Check build logs
- Make sure `frontend/package.json` has all dependencies
- Verify Node version is 18

### Issue 4: Backend keeps sleeping (Render free tier)
**Solution**: Free tier sleeps after inactivity. First request might be slow (30-60s).

### Issue 5: MongoDB connection fails
**Solution**: 
- Whitelist all IPs (0.0.0.0/0) in MongoDB Atlas Network Access
- Verify connection string is correct

---

## 🎉 Success!

Your MediVault app is now live!

**Frontend**: `https://your-app.netlify.app`
**Backend**: `https://your-backend.onrender.com`

---

## 📝 Important Notes

1. **Free Tier Limitations**:
   - Render: Backend sleeps after 15 min inactivity
   - MongoDB Atlas: 512 MB storage limit
   - Netlify: 100 GB bandwidth/month

2. **Security**:
   - Change JWT_SECRET in production
   - Never commit `.env` files
   - Use environment variables for all secrets

3. **Performance**:
   - First load on Render might be slow (cold start)
   - Subsequent requests are fast

4. **Updates**:
   - Push to GitHub → Auto-deploys to Netlify
   - Backend updates require manual redeploy on Render (or enable auto-deploy)

---

## 🆘 Need Help?

If you encounter issues:
1. Check Netlify build logs
2. Check Render deployment logs
3. Check browser console for errors
4. Verify all environment variables are set

---

## 📊 Monitoring

- **Netlify Dashboard**: View deployments, analytics
- **Render Dashboard**: View logs, metrics
- **MongoDB Atlas**: Monitor database usage

Good luck with your deployment! 🚀
