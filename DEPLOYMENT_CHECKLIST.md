# 🚀 MediVault Deployment Checklist

## Before You Start
- [ ] GitHub repository is up to date
- [ ] All code is committed and pushed
- [ ] You have accounts on:
  - [ ] MongoDB Atlas (https://www.mongodb.com/cloud/atlas)
  - [ ] Render (https://render.com)
  - [ ] Netlify (https://www.netlify.com)

---

## Step 1: Database Setup (10 minutes)
- [ ] Create MongoDB Atlas account
- [ ] Create FREE cluster
- [ ] Create database user
- [ ] Whitelist all IPs (0.0.0.0/0)
- [ ] Get connection string
- [ ] Test connection string

---

## Step 2: Backend Deployment (15 minutes)
- [ ] Login to Render
- [ ] Create new Web Service
- [ ] Connect GitHub repo
- [ ] Configure:
  - [ ] Root Directory: `backend`
  - [ ] Build Command: `npm install`
  - [ ] Start Command: `npm start`
- [ ] Add Environment Variables:
  - [ ] MONGODB_URI
  - [ ] JWT_SECRET
  - [ ] PORT (5000)
  - [ ] OPENROUTER_API_KEY
- [ ] Deploy
- [ ] Wait for deployment to complete
- [ ] Copy backend URL
- [ ] Test: `https://your-backend.onrender.com/api/health`

---

## Step 3: Update Frontend (5 minutes)
- [ ] Update `frontend/.env.production`:
  ```
  REACT_APP_API_URL=https://your-backend-url.onrender.com/api
  ```
- [ ] Commit and push changes:
  ```bash
  git add .
  git commit -m "Update API URL for production"
  git push origin main
  ```

---

## Step 4: Frontend Deployment (10 minutes)
- [ ] Login to Netlify
- [ ] Click "Add new site" → "Import an existing project"
- [ ] Connect GitHub
- [ ] Select repository
- [ ] Configure build:
  - [ ] Base directory: `frontend`
  - [ ] Build command: `npm install && npm run build`
  - [ ] Publish directory: `frontend/build`
- [ ] Add environment variable:
  - [ ] Key: `REACT_APP_API_URL`
  - [ ] Value: Your Render backend URL + `/api`
- [ ] Deploy site
- [ ] Wait for deployment

---

## Step 5: Testing (10 minutes)
- [ ] Open Netlify URL
- [ ] Test Registration
- [ ] Test Login (Patient)
- [ ] Test Login (Doctor)
- [ ] Test Dashboard
- [ ] Test Appointments
- [ ] Test AI Chatbot
- [ ] Test Medical Records
- [ ] Check browser console for errors

---

## Step 6: Final Configuration
- [ ] Custom domain (optional)
- [ ] Enable HTTPS (should be automatic)
- [ ] Update GitHub README with live URLs
- [ ] Share the link!

---

## 🎉 Deployment Complete!

Your live URLs:
- **Frontend**: `https://your-app.netlify.app`
- **Backend**: `https://your-backend.onrender.com`

---

## 📝 Post-Deployment

### Share Your Project
- [ ] Update README with live demo link
- [ ] Add screenshots
- [ ] Share on LinkedIn/Twitter
- [ ] Add to your portfolio

### Monitor
- [ ] Check Netlify analytics
- [ ] Monitor Render logs
- [ ] Check MongoDB usage

### Maintain
- [ ] Regular updates
- [ ] Security patches
- [ ] Feature additions

---

## ⚠️ Important Reminders

1. **First Load**: Render free tier sleeps after inactivity. First request may take 30-60 seconds.

2. **Environment Variables**: Double-check all environment variables are set correctly.

3. **CORS**: Backend should allow requests from your Netlify domain.

4. **API Keys**: Keep your OpenRouter API key secure.

5. **Database**: MongoDB free tier has 512MB limit.

---

## 🆘 Troubleshooting

### Frontend Issues
- Check Netlify build logs
- Verify API URL is correct
- Check browser console

### Backend Issues
- Check Render logs
- Verify MongoDB connection
- Check environment variables

### Can't Connect
- Verify both URLs are HTTPS
- Check CORS settings
- Test backend health endpoint

---

## Need Help?

Read the full guide: `NETLIFY_DEPLOYMENT.md`

Good luck! 🚀
