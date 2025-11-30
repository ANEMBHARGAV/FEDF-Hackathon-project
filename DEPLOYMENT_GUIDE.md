# Backend Deployment Guide

Your backend is ready to deploy to Render, Railway, or Heroku. Choose one option below.

---

## Option 1: Deploy to Render.com (Recommended - Free Tier)

### Step 1: Prepare Your Repository
1. Push your code to GitHub (if not already done)
2. Make sure `.gitignore` includes `node_modules/` and `database.db`

### Step 2: Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub account
3. Click "New +" → "Web Service"
4. Connect your GitHub repository

### Step 3: Configure Deployment
- **Name**: `peerreview-backend` (or your choice)
- **Environment**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `node server.js`
- **Region**: Choose closest to you

### Step 4: Add Environment Variables
In the Render dashboard, go to **Environment** and add:
```
PORT=5000
JWT_SECRET=your-secure-random-key-here
NODE_ENV=production
```

### Step 5: Deploy
Click "Create Web Service" and wait for deployment. Your backend URL will be something like:
```
https://peerreview-backend.onrender.com
```

---

## Option 2: Deploy to Railway.app (Free Tier)

### Step 1: Create Railway Account
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository

### Step 2: Configure
- Railway auto-detects Node.js
- It will run `npm install` and `npm start`

### Step 3: Add Environment Variables
In Railway dashboard → Variables:
```
PORT=5000
JWT_SECRET=your-secure-random-key-here
NODE_ENV=production
```

### Step 4: Deploy
Click "Deploy" and Railway will build and deploy automatically.

Your backend URL will be something like:
```
https://peerreview-backend-production.up.railway.app
```

---

## Option 3: Deploy to Heroku (Free Tier Removed - Paid Only)

**Note**: Heroku removed free tier in November 2022. Paid plans start at $7/month.

If you still want to use Heroku:
1. Create account at [heroku.com](https://heroku.com)
2. Install Heroku CLI
3. Run: `heroku login`
4. Run: `heroku create your-app-name`
5. Add environment variables: `heroku config:set JWT_SECRET=your-key`
6. Deploy: `git push heroku main`

---

## Step 5: Update Frontend API URL

After deployment, update your frontend to use the deployed backend URL.

### Find and Update API Calls
Search for `localhost:5000` or `http://localhost` in your React components and replace with your deployed backend URL.

**Example**:
```typescript
// Before
const API_URL = 'http://localhost:5000';

// After (Render)
const API_URL = 'https://peerreview-backend.onrender.com';

// After (Railway)
const API_URL = 'https://peerreview-backend-production.up.railway.app';
```

---

## Database Note

Your backend uses SQLite with a local `database.db` file. This works fine for deployment, but:

- **Data persists** on the server's file system
- **Free tier limitations**: Some platforms may reset the file system periodically
- **For production**: Consider migrating to PostgreSQL (both Render and Railway offer free PostgreSQL databases)

---

## Testing Your Deployment

Once deployed, test the health endpoint:
```
GET https://your-backend-url/api/health
```

Should return:
```json
{
  "status": "Server is running",
  "timestamp": "2025-11-30T..."
}
```

---

## Troubleshooting

### Deployment fails
- Check build logs in the platform dashboard
- Ensure `package.json` has all dependencies
- Verify `server.js` exists in root directory

### CORS errors
- CORS is already enabled in `server.js`
- Make sure frontend URL is accessible from backend

### Database errors
- SQLite database is created automatically on first run
- Check server logs for database initialization messages

---

## Quick Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] `.gitignore` configured correctly
- [ ] `server.js` uses `process.env.PORT`
- [ ] Environment variables set in platform
- [ ] Frontend API URL updated to deployed backend
- [ ] Test `/api/health` endpoint
- [ ] Test login/register endpoints
