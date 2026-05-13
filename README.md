# 📋 Team Task Manager - Full Stack Application

A complete full-stack task management application with authentication, project management, and role-based access control.

## 🎯 Features

✅ **User Authentication**
- Signup/Login with JWT authentication
- Secure password hashing with bcryptjs
- Token-based access control

✅ **Project Management**
- Create, read, update, delete projects
- Add team members to projects
- Project status tracking

✅ **Task Management**
- Create and assign tasks
- Task status tracking (Pending, In Progress, Completed)
- Priority levels (Low, Medium, High)
- Due date management
- Overdue task detection

✅ **Dashboard**
- View task statistics
- Track completed/pending tasks
- Monitor overdue items
- User-friendly interface

✅ **Role-Based Access Control**
- Admin role with full control
- Member role with limited permissions

## 🛠️ Technology Stack

### Backend
- Node.js + Express.js
- MongoDB with Mongoose
- JWT authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router v6
- Axios for API calls
- Context API for state management

### Deployment
- Railway (both backend and frontend)

## 📦 Project Structure

```
team-task-manager/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   └── taskController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Project.js
│   │   └── Task.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── projects.js
│   │   └── tasks.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── ProjectDetail.jsx
│   │   │   └── NotFound.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .gitignore
├── COMPLETE_GUIDE.md
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Account (MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
   - Create/update `.env` file:
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-manager?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key_make_it_long_and_random_at_least_32_chars_long
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

4. **Start the server**
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

Frontend will be available on `http://localhost:5173`

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Projects
- `POST /api/projects` - Create project (protected)
- `GET /api/projects` - Get all projects (protected)
- `GET /api/projects/:id` - Get single project (protected)
- `PUT /api/projects/:id` - Update project (protected)
- `DELETE /api/projects/:id` - Delete project (protected)
- `POST /api/projects/:id/members` - Add member (protected)

### Tasks
- `POST /api/tasks` - Create task (protected)
- `GET /api/tasks/project/:projectId` - Get project tasks (protected)
- `GET /api/tasks/:id` - Get single task (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)
- `GET /api/tasks/overdue` - Get overdue tasks (protected)
- `GET /api/tasks/stats` - Get dashboard stats (protected)

## 🔑 Authentication

All protected endpoints require JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## 📚 Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'Admin' | 'Member',
  createdAt: Date
}
```

### Project
```javascript
{
  name: String,
  description: String,
  admin: ObjectId (User),
  members: [ObjectId (User)],
  status: 'Active' | 'Completed' | 'On Hold',
  createdAt: Date
}
```

### Task
```javascript
{
  title: String,
  description: String,
  project: ObjectId (Project),
  assignee: ObjectId (User),
  status: 'Pending' | 'In Progress' | 'Completed',
  priority: 'Low' | 'Medium' | 'High',
  dueDate: Date,
  createdBy: ObjectId (User),
  createdAt: Date
}
```

## 🚢 Deployment to Railway

### Backend Deployment

1. **Create Railway Account**
   - Go to https://railway.app
   - Sign up with GitHub

2. **Connect Repository**
   - Create new project
   - Connect GitHub repo

3. **Set Environment Variables**
   - Add `MONGODB_URI`, `JWT_SECRET`, `PORT`, etc.

4. **Deploy**
   - Railway will automatically deploy on push

### Frontend Deployment

1. **Build for production**
```bash
npm run build
```

2. **Deploy to Railway**
   - Create new project
   - Connect GitHub repo
   - Set build command: `npm run build`
   - Set start command: `npm run preview`

## ✅ Testing Checklist

- [ ] User can signup
- [ ] User can login
- [ ] User can create projects
- [ ] User can add team members
- [ ] User can create tasks
- [ ] Tasks show in project detail
- [ ] User can update task status
- [ ] Dashboard shows correct stats
- [ ] User can delete tasks/projects
- [ ] Overdue tasks are detected
- [ ] Token expiration works
- [ ] Error handling works

## 📝 Notes

1. **Password Security**: Minimum 6 characters, bcryptjs hashing
2. **Email Validation**: Validator library ensures valid emails
3. **JWT Expiration**: Tokens expire in 7 days (configurable)
4. **CORS Enabled**: Frontend can communicate with backend
5. **Error Handling**: Comprehensive error messages

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify MongoDB URI is correct
- Check IP whitelist in MongoDB Atlas
- Ensure credentials are accurate

### CORS Errors
- Check backend CORS settings
- Verify API_BASE_URL in frontend

### Authentication Issues
- Clear localStorage and try again
- Check JWT_SECRET is consistent
- Verify token format in requests

## 📖 Further Reading

- Express.js: https://expressjs.com/
- MongoDB: https://www.mongodb.com/
- React: https://react.dev/
- Railway: https://railway.app/docs

## 📄 License

MIT License

## 👤 Author

Your Name

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Happy Coding! 🚀**
