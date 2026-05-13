# 📐 Team Task Manager - Architecture & Development Guide

## 🎯 Project Overview

Team Task Manager is a full-stack web application that enables teams to:
- Authenticate securely
- Manage projects
- Create and track tasks
- Monitor progress with a dashboard
- Control access with role-based permissions

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    USER BROWSER                             │
│                  (React Frontend)                            │
│          ↓ HTTP/HTTPS ↑                                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   ┌──────────────────────────────┐                          │
│   │    React Components          │                          │
│   ├──────────────────────────────┤                          │
│   │ • Authentication Pages       │ ───→ Context API ─────┐  │
│   │ • Dashboard                  │          ↓            │  │
│   │ • Project Management UI      │    Token Management   │  │
│   │ • Task Management UI         │          ↓            │  │
│   └──────────────────────────────┘    Axios (HTTP)       │  │
│              ↓ Authorization Header    ↓                  │  │
├─────────────────────────────────────────────────────────────┤
│   Router     ↓                                               │
│         https://api.example.com/api                          │
│   ↓                                                          │
│   ┌─────────────────────────────────────────────────────┐   │
│   │        NODE.js EXPRESS SERVER (Backend)             │   │
│   ├─────────────────────────────────────────────────────┤   │
│   │  Routes → Controllers → Business Logic              │   │
│   │     ↓                     ↓                          │   │
│   │  /auth      ← authController                        │   │
│   │  /projects  ← projectController                     │   │
│   │  /tasks     ← taskController                        │   │
│   │                                                      │   │
│   │  Middleware:                                         │   │
│   │  - JWT Authentication                               │   │
│   │  - CORS Handling                                     │   │
│   │  - Error Handling                                    │   │
│   │     ↓                                                │   │
│   │  Models (Mongoose)                                   │   │
│   │  - User.js                                           │   │
│   │  - Project.js                                        │   │
│   │  - Task.js                                           │   │
│   │     ↓                                                │   │
│   └─────────────────────────────────────────────────────┘   │
│                       ↓                                       │
├─────────────────────────────────────────────────────────────┤
│   MongoDB (NoSQL Database)                                   │
│   ┌─────────────────────────────────────────────────────┐   │
│   │  Collections:                                        │   │
│   │  • users        - Store user accounts               │   │
│   │  • projects     - Store project data                │   │
│   │  • tasks        - Store task data                   │   │
│   │                                                      │   │
│   │  Relationships:                                      │   │
│   │  User ← 1:N → Projects ← 1:N → Tasks              │   │
│   └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 🔐 Authentication Flow

```
User Input (Email/Password)
         ↓
   Frontend Form
         ↓
   POST /api/auth/signup or /api/auth/login
         ↓
   Backend - authController
         ↓
   Validate Input
         ↓
   Database Query
         ↓
   Compare Passwords (bcryptjs)
         ↓
   Generate JWT Token
         ↓
   Send Token + User Data
         ↓
   Store in localStorage (Frontend)
         ↓
   Redirect to Dashboard
         ↓
   Add Token to All Future Requests
         ↓
   Server Validates Token
         ↓
   Grant Access to Protected Routes
```

## 📊 Data Models Explained

### User Model
```javascript
User {
  _id: ObjectId (MongoDB ID),
  name: String,           // User's full name
  email: String,          // Unique email address
  password: String,       // Hashed password (bcryptjs)
  role: String,           // 'Admin' or 'Member'
  createdAt: Date         // Account creation date
}
```

### Project Model
```javascript
Project {
  _id: ObjectId,
  name: String,                    // Project title
  description: String,             // Project description
  admin: Reference to User,        // Project creator (has full control)
  members: [Reference to User],    // Team members in project
  status: String,                  // 'Active', 'Completed', 'On Hold'
  createdAt: Date
}
```

### Task Model
```javascript
Task {
  _id: ObjectId,
  title: String,                   // Task title
  description: String,             // Task details
  project: Reference to Project,   // Which project
  assignee: Reference to User,     // Who it's assigned to
  status: String,                  // 'Pending', 'In Progress', 'Completed'
  priority: String,                // 'Low', 'Medium', 'High'
  dueDate: Date,                  // When it's due
  createdBy: Reference to User,    // Who created it
  createdAt: Date
}
```

## 🔄 Request-Response Flow

### Example: Create Task

```
1. FRONTEND
   - User fills form
   - POST /tasks
   - Payload: {
       title: "Design Homepage",
       description: "Create responsive design",
       projectId: "project_123",
       assigneeId: "user_456",
       dueDate: "2024-12-25",
       priority: "High"
     }
   - Header: Authorization: "Bearer <JWT_TOKEN>"

2. BACKEND (Server.js)
   - CORS check ✓
   - Route: POST /tasks
   - Matches tasks.js route

3. MIDDLEWARE (auth.js)
   - Extract token from header
   - Verify JWT signature
   - Decode token → get userId
   - Save to req.userId
   - Continue to controller

4. CONTROLLER (taskController.js)
   - Validate input data
   - Check if project exists
   - Create task document
   - Save to MongoDB
   - Return success response

5. DATABASE (MongoDB)
   - Store task document
   - Return saved object with _id

6. RESPONSE
   {
     success: true,
     message: "Task created successfully",
     task: {
       _id: "task_789",
       title: "Design Homepage",
       project: "project_123",
       assignee: "user_456",
       status: "Pending",
       priority: "High",
       dueDate: "2024-12-25",
       createdAt: "2024-11-20"
     }
   }

7. FRONTEND
   - Receive response
   - Update state
   - Show success message
   - Redirect/Refresh task list
```

## 🔒 Security Measures

### 1. Password Security
```javascript
// Hashing before storage
const salt = await bcrypt.genSalt(10);
this.password = await bcrypt.hash(this.password, salt);

// Comparing for login
const isMatch = await bcrypt.compare(enteredPassword, storedPassword);
```

### 2. Authentication (JWT)
```javascript
// Token generation
const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: '7d' });

// Token verification
const decoded = jwt.verify(token, SECRET);
// If invalid or expired, throws error
```

### 3. Authorization
```javascript
// Middleware checks token
app.get('/protected', protect, (req, res) => {
  // Only authenticated users reach here
  const userId = req.userId; // From decoded token
});
```

### 4. Input Validation
```javascript
// Validator library
if (!validator.isEmail(email)) throw Error('Invalid email');
if (password.length < 6) throw Error('Password too short');
```

## 🚀 Key Features Breakdown

### Feature 1: Authentication

**Components Involved:**
- `routes/auth.js` - API endpoints
- `controllers/authController.js` - Business logic
- `models/User.js` - Database schema
- `middleware/auth.js` - Token verification
- `Login.jsx`, `Signup.jsx` - UI pages
- `AuthContext.jsx` - State management

### Feature 2: Project Management

**CRUD Operations:**
```
Create:  POST /api/projects
         → Create new project with user as admin
         
Read:    GET /api/projects
         → Get all projects user is part of
         
Update:  PUT /api/projects/:id
         → Update project (admin only)
         
Delete:  DELETE /api/projects/:id
         → Delete project (admin only)
```

### Feature 3: Task Management

**CRUD Operations:**
```
Create:  POST /api/tasks
         → Create task in project
         
Read:    GET /api/tasks/project/:projectId
         → Get all tasks in project
         
Update:  PUT /api/tasks/:id
         → Update task status/priority
         
Delete:  DELETE /api/tasks/:id
         → Remove task
```

### Feature 4: Dashboard

**Components:**
- Task statistics (total, completed, pending, overdue)
- Quick overview of user's tasks
- Navigation to projects/tasks

## 💾 Database Relationships

```
┌─────────────┐
│   Users     │
├─────────────┤
│ _id (PK)    │
│ name        │
│ email       │
│ role        │
└──────┬──────┘
       │
       │ 1:N (Admin/Members)
       ↓
┌──────────────────┐
│   Projects       │
├──────────────────┤
│ _id (PK)         │
│ admin (FK→User)  │
│ members[] (FK)   │
│ name             │
└──────┬───────────┘
       │
       │ 1:N
       ↓
┌──────────────────┐
│    Tasks         │
├──────────────────┤
│ _id (PK)         │
│ project (FK)     │
│ assignee (FK)    │
│ createdBy (FK)   │
│ title            │
│ status           │
└──────────────────┘
```

## 🧠 State Management (Frontend)

### AuthContext provides:
```javascript
{
  user: { id, name, email, role },
  token: "jwt_token_here",
  loading: boolean,
  isAuthenticated: boolean,
  login: (email, password) => Promise,
  signup: (name, email, password) => Promise,
  logout: () => void
}
```

### Local State Examples:
```javascript
// In Projects.jsx
const [projects, setProjects] = useState([]);
const [loading, setLoading] = useState(true);
const [showForm, setShowForm] = useState(false);
```

## 🔗 API Communication (Axios)

```javascript
// frontend/src/services/api.js

// Interceptor adds token to all requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Usage in components
const response = await taskService.getDashboardStats();
// Automatically includes token in header
```

## 🎯 Development Workflow

### 1. Build Backend First
- Write models/schema
- Create controllers with business logic
- Set up routes
- Test with Postman/Thunder Client

### 2. Build Frontend
- Design UI components
- Create pages
- Set up routing
- Connect to APIs
- Test user interactions

### 3. Integration Testing
- Test all features end-to-end
- Check error handling
- Verify validation

### 4. Deployment
- Push to GitHub
- Deploy on Railway
- Monitor logs
- Test production URLs

## 📝 Common Code Patterns

### GET Request (Fetch Data)
```javascript
// Backend
router.get('/projects', protect, projectController.getProjects);

// Frontend
const response = await projectService.getProjects();
setProjects(response.data.projects);
```

### POST Request (Create Data)
```javascript
// Backend
router.post('/projects', protect, projectController.createProject);

// Frontend
await projectService.createProject(formData);
fetchProjects(); // Refresh list
```

### Protected Routes (Authorization)
```javascript
// Backend
router.use(protect); // All routes below require token

// Frontend
<Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
```

## 🐛 Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| Cannot POST to /api/tasks | Missing auth token | Add token to localStorage and headers |
| MongoDB connection error | Invalid URI | Check connection string format |
| Token invalid | Token expired or corrupted | Logout and login again |
| CORS error | Backend CORS not configured | Update cors() in server.js |
| Form not submitting | Validation error | Check all required fields |

## 📈 Scaling Considerations

### Current Limitations:
- Single backend instance
- No caching mechanism
- No pagination (loads all tasks)

### Future Improvements:
- Add Redis caching
- Implement pagination
- Add file uploads for tasks
- Email notifications
- Real-time updates (WebSocket)
- Analytics dashboard

## 🧪 Testing Strategy

### Manual Testing
```
1. Test signup with various emails
2. Test login with wrong password
3. Create project and verify in DB
4. Add member and check permissions
5. Create task with all priorities
6. Update task status
7. Delete and verify removal
```

### Automated Testing (Future)
```javascript
// Example Jest test
describe('Auth Controller', () => {
  test('should create user', async () => {
    const user = await signup({
      name: 'John',
      email: 'john@example.com',
      password: '123456'
    });
    expect(user.email).toBe('john@example.com');
  });
});
```

---

**This architecture provides:**
✅ Scalability - Can add more features easily
✅ Security - JWT authentication + password hashing
✅ Maintainability - Separation of concerns
✅ Testability - Clear data flows
✅ Performance - Efficient queries and validation

**Ready to build! 🚀**
