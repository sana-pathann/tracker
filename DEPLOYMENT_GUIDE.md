# 🚀 Deployment Guide - Railway

Complete guide to deploy Team Task Manager on Railway.

## 📋 Pre-Deployment Checklist

- [ ] All tests pass locally
- [ ] `.env` file created (not committed)
- [ ] MongoDB Atlas account active
- [ ] GitHub repository created and pushed
- [ ] `.gitignore` configured properly
- [ ] No sensitive data in code

## 🛣️ Deployment Path

```
Local Development
       ↓
GitHub Repository
       ↓
Railway Project
       ├─ Backend Service
       └─ Frontend Service
```

## 📚 Step 1: Prepare GitHub Repository

### 1.1: Create `.gitignore` files

**Backend `.gitignore`:**
```
node_modules/
.env
.env.local
dist/
build/
*.log
```

**Frontend `.gitignore`:**
```
node_modules/
dist/
build/
.env
.env.local
*.log
```

### 1.2: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Team Task Manager"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/team-task-manager.git
git push -u origin main
```

## 🚂 Step 2: Deploy Backend on Railway

### 2.1: Create Railway Account

1. Visit https://railway.app
2. Sign up with GitHub
3. Click "Create New Project"

### 2.2: Connect GitHub Repository

1. Click "Deploy from GitHub Repo"
2. Select your repository
3. Choose `team-task-manager`
4. Click "Deploy"

### 2.3: Add PostgreSQL or MongoDB

Option A - MongoDB Atlas (Recommended):
1. Don't add database in Railway
2. Use MongoDB Atlas connection string

Option B - MongoDB on Railway:
1. Click "Add Service"
2. Select "MongoDB"
3. It will auto-generate connection string

### 2.4: Configure Environment Variables

1. Go to "Variables" tab
2. Add the following:

```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-manager?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_at_least_32_chars_long_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=production
```

### 2.5: Set Build & Start Commands

1. **Build Command**: Leave empty (Railway auto-detects)
2. **Start Command**: Leave empty (Railway auto-detects from package.json)

**Or manually set:**
- Build: `cd backend && npm install`
- Start: `cd backend && npm start`

### 2.6: Railway will automatically:
- Install dependencies
- Build the project
- Start the server
- Generate a public URL

✅ Backend deployed! You'll get a URL like: `https://you-project-backend-prod.railway.app`

## 🎨 Step 3: Deploy Frontend on Railway

### 3.1: Create New Railway Service

1. Go to your project
2. Click "Add Service"
3. Select "GitHub Repo"
4. Choose the same repository
5. Click "Deploy"

### 3.2: Configure Frontend Service

1. Click on the frontend service
2. Go to "Variables"
3. Add:

```
VITE_APP_API_URL=https://your-backend-url.railway.app/api
NODE_ENV=production
```

### 3.3: Set Build & Start Commands

- **Build**: `cd frontend && npm run build`
- **Start**: `cd frontend && npm run preview`

Or leave empty for auto-detection.

### 3.4: Configure Public URL

1. Click on frontend service
2. Go to "Networking"
3. Enable "Public URL"
4. You'll get a public URL like: `https://team-task-manager-prod.railway.app`

## 🔧 Step 4: Post-Deployment Configuration

### 4.1: Update Frontend API Base URL

The frontend needs to know the backend URL. This should be set in:

**`frontend/src/services/api.js`**
```javascript
const API_BASE_URL = process.env.VITE_APP_API_URL || 'http://localhost:5000/api';
```

### 4.2: Configure CORS in Backend

Update `server.js`:
```javascript
const cors = require('cors');

const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:5173',
  'https://your-frontend-url.railway.app'
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));
```

### 4.3: Verify Deployment

1. Open your frontend URL
2. Try signing up
3. Create a project
4. Add a task
5. If it works, deployment is successful! ✅

## 📱 Testing Production Deployment

### Test Cases:
- [ ] Signup/Login works
- [ ] Can create projects
- [ ] Can create tasks
- [ ] Dashboard loads
- [ ] Tasks persist after refresh
- [ ] Can log out
- [ ] Error messages display

## 🔒 Production Best Practices

### 1. Update JWT Secret
```
JWT_SECRET=<generate-new-random-string>
```

### 2. Enable HTTPS
- Railway auto-enables HTTPS
- Update API calls to use `https://`

### 3. Database Backup
- Enable MongoDB Atlas auto-backup
- Set retention to 30+ days

### 4. Monitor Logs
1. Go to Railway project
2. Click "Logs"
3. Monitor for errors

### 5. Set Up Environment-Specific Configs

**For Production (.env.production):**
```
NODE_ENV=production
JWT_EXPIRE=24h (shorter for production)
MONGODB_RETRIES=5
```

## 🆘 Troubleshooting

### Issue: Backend returns 502 Bad Gateway

**Solution:**
1. Check Railway logs
2. Verify environment variables
3. Ensure MongoDB is accessible
4. Check CORS configuration

### Issue: Frontend can't connect to backend

**Solution:**
1. Update `VITE_APP_API_URL` in frontend variables
2. Check CORS headers
3. Verify backend is running
4. Check network tab in browser DevTools

### Issue: MongoDB connection timeout

**Solution:**
1. Add Railway IP to MongoDB Atlas whitelist
2. Or use MongoDB Atlas on Railway

### Issue: Deployment is slow

**Solution:**
1. Check if building is happening
2. Optimize dependencies
3. Consider caching in Railway

## 📊 Monitoring

### Check Railway Dashboard:
1. **Deployments**: See deployment history
2. **Logs**: Real-time application logs
3. **Metrics**: CPU, Memory, Network usage
4. **Environment**: Current variables

### Set Up Alerts:
1. Go to Settings
2. Enable email notifications
3. Get alerts on deployment failures

## 🔄 Redeployment

### Manual Redeploy:
1. Go to Railway project
2. Click "Services"
3. Select service
4. Click "Redeploy"

### Auto-Deploy on Git Push:
- Already enabled by default
- Push to main → Auto-deploys

## 📿 Deployment URLs

After successful deployment, you'll have:

**Backend:** `https://team-task-manager-backend.railway.app`
**Frontend:** `https://team-task-manager-frontend.railway.app`

## 📝 Environment Variables Reference

| Variable | Purpose | Example |
|----------|---------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | DB connection | mongodb+srv://... |
| JWT_SECRET | Token signing key | your_secret_key |
| JWT_EXPIRE | Token expiration | 7d |
| NODE_ENV | Environment | production |
| VITE_APP_API_URL | Backend URL | https://backend-url.railway.app/api |

## ✅ Deployment Checklist

- [ ] GitHub repo created and pushed
- [ ] Backend deployed on Railway
- [ ] Frontend deployed on Railway
- [ ] Environment variables configured
- [ ] Database connected
- [ ] CORS configured
- [ ] All tests passing
- [ ] URLs noted down
- [ ] Team notified of deployment

## 🚀 You're Live!

Your Team Task Manager is now live:
- 🎯 Frontend: `https://your-frontend-url.railway.app`
- 🔧 Backend: `https://your-backend-url.railway.app`
- 📊 Your live application is ready to use!

---

**Deployment Complete! 🎉**
