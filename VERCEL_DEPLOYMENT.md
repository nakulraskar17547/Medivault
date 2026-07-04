# 🚀 MediVault Vercel Deployment Guide

## Quick Start - 3 Steps

### Step 1: Fix Package.json (DONE ✅)
Already fixed! `react-scripts` is now properly configured.

### Step 2: Commit & Push Changes
```bash
git add .
git commit -m "Fix package.json and add Vercel config"
git push origin main
```

### Step 3: Deploy on Vercel

#### Option A: Deploy via Vercel Dashboard (Easiest)

1. **Go to Vercel**
   - Visit: https://vercel.com
   - Click "Sign Up" or "Login"
   - Choose "Continue with GitHub"

2. **Import Project**
   - Click "Add New..." → "Project"
   - Find your repository: `nakulraskar17547/Medivault`
   - Click "Import"

3. **Configure Project**
   - **Framework Preset**: Create React App (auto-detected)
   - **Root Directory**: `frontend` ⚠️ IMPORTANT!
   - **Build Command**: `npm run build` (auto-filled)
   - **Output Directory**: `build` (auto-filled)
   - **Install Command**: `npm install` (auto-filled)

4. **Environment Variables** (Click "Environment Variables")
   - Add:
     ```
     Key: REACT_APP_API_URL
     Value: https://your-backend-url.onrender.com/api
     ```
   - (You'll get backend URL in next section)

5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Get your URL: `https://your-project.vercel.app`

---

## Backend Deployment (Required)

Vercel is for frontend only. You need to deploy backend separately.

### Deploy Backend to Render (Free)

1. **MongoDB Atlas Setup**
   - Go to: https://cloud.mongodb.com
   - Create FREE cluster
   - Get connection string
   - Whitelist all IPs: `0.0.0.0/0`

2. **Render Setup**
   - Go to: https://render.com
   - Sign up with GitHub
   - Click "New +" → "Web Service"
   - Connect to: `nakulraskar17547/Medivault`
   - Configure:
     - **Name**: `medivault-backend`
     - **Root Directory**: `backend`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Instance Type**: Free

3. **Environment Variables**
   ```
   MONGODB_URI=mongodb+srv://your-connection-string
   JWT_SECRET=your-secret-key-here
   PORT=5000
   OPENROUTER_API_KEY=your-openrouter-api-key-here
   ```

4. **Deploy & Get URL**
   - Click "Create Web Service"
   - Wait 5-10 minutes
   - Copy your backend URL: `https://medivault-backend.onrender.com`

5. **Update Vercel Environment Variable**
   - Go back to Vercel Dashboard
   - Click your project → Settings → Environment Variables
   - Update `REACT_APP_API_URL` with your Render backend URL
   - Redeploy: Deployments → Click "..." → "Redeploy"

---

## ✅ Verification

1. **Test Backend**
   ```
   https://your-backend.onrender.com/api/health
   ```
   Should show: `{"status":"OK","message":"MediVault API is running"}`

2. **Test Frontend**
   - Open: `https://your-project.vercel.app`
   - Try registering
   - Login and test features

---

## 🎯 Final URLs

- **Frontend (Vercel)**: `https://your-project.vercel.app`
- **Backend (Render)**: `https://medivault-backend.onrender.com`

---

## 🔧 Common Issues

### Issue: "react-scripts: command not found"
**Fixed!** The package.json update resolves this.

### Issue: Can't connect to backend
**Solution**: 
1. Check environment variable in Vercel
2. Make sure backend URL ends with `/api`
3. Verify backend is deployed and running

### Issue: CORS errors
**Solution**: Backend needs to allow your Vercel domain. Update `backend/server.js`:
```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'https://your-project.vercel.app'],
  credentials: true
}));
```

### Issue: Build fails
**Solution**:
1. Check Vercel build logs
2. Verify Root Directory is set to `frontend`
3. Check all dependencies are in package.json

---

## 🚀 Auto-Deploy

Vercel automatically redeploys when you push to GitHub!

```bash
git add .
git commit -m "Update feature"
git push
```

Vercel will automatically build and deploy. ✨

---

## 💡 Tips

1. **Custom Domain**: Add custom domain in Vercel Dashboard → Settings → Domains

2. **Analytics**: Enable Vercel Analytics for free visitor insights

3. **Performance**: Vercel Edge Network makes your app super fast globally

4. **Preview Deployments**: Every branch gets its own preview URL

---

## 📊 Free Tier Limits

- **Vercel**: 
  - 100 GB bandwidth/month
  - Unlimited projects
  - Auto SSL

- **Render (Backend)**:
  - Sleeps after 15 min inactivity
  - 750 hours/month free

- **MongoDB Atlas**:
  - 512 MB storage
  - Unlimited clusters

---

## 🎉 You're Done!

Your MediVault app is now live on Vercel!

Share it on:
- LinkedIn
- Twitter  
- Portfolio
- GitHub README

---

## Need Help?

If deployment fails, check:
1. Vercel deployment logs
2. Root Directory is set to `frontend`
3. Environment variables are set
4. Backend is deployed and accessible

Good luck! 🚀
