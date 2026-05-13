# 🎯 Quick Start Guide - Team Task Manager

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 2: MongoDB Setup (2 minutes)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster (free tier)
4. Get connection string
5. Add your IP to whitelist
6. Copy connection string

### Step 3: Environment Configuration

**Update `backend/.env`:**
```
PORT=5000
MONGODB_URI=<your_mongodb_connection_string>
JWT_SECRET=your_super_secret_key_at_least_32_chars_long
JWT_EXPIRE=7d
NODE_ENV=development
```

### Step 4: Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
✅ Backend running on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Frontend running on http://localhost:5173

### Step 5: Test the App

1. Open http://localhost:5173
2. Click "Sign up"
3. Create an account
4. You're in! 🎉

## 🧪 Test Features

### Feature 1: Authentication
- [ ] Sign up with email
- [ ] Login
- [ ] Logout

### Feature 2: Projects
- [ ] Create new project
- [ ] View all projects
- [ ] Delete project

### Feature 3: Tasks
- [ ] Create task in project
- [ ] Change task status
- [ ] Set priority
- [ ] Update due date

### Feature 4: Dashboard
- [ ] View task statistics
- [ ] Check overdue count
- [ ] Monitor progress

## 🔧 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| MongoDB Connection Error | Check connection string and IP whitelist |
| CORS Error | Restart backend server |
| Token Expired | Clear localStorage and login again |
| Port Already in Use | Change port in .env file |

## 📱 API Quick Reference

```javascript
// Login
POST /api/auth/login
{ email, password }

// Create Project
POST /api/projects
{ name, description }

// Create Task
POST /api/tasks
{ title, description, projectId, assigneeId, dueDate, priority }

// Get Dashboard Stats
GET /api/tasks/stats
```

## 🚀 Next Steps

1. ✅ Complete setup above
2. 📝 Test all features
3. 🎨 Customize styling (if needed)
4. 📦 Prepare for deployment
5. 🚀 Deploy on Railway

## 📞 Need Help?

Refer to `COMPLETE_GUIDE.md` for detailed documentation on:
- Architecture explanation
- API endpoint details
- Database schema
- Debugging tips

---

**You're all set! Start building! 🚀**
