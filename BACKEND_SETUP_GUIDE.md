# Backend Setup Guide - Database & API Integration

## 🎯 Overview

Your project now includes a complete backend with:
- ✅ Express.js server
- ✅ SQLite database
- ✅ User authentication with JWT
- ✅ Password hashing with bcrypt
- ✅ RESTful API endpoints
- ✅ Frontend-backend integration
- ✅ Fallback to localStorage if backend is down

---

## 📋 Prerequisites

- Node.js 16+ installed
- npm or yarn package manager
- Basic understanding of REST APIs

---

## 🚀 Installation & Setup

### Step 1: Install Dependencies

```bash
cd Frontendproject
npm install
```

This will install:
- **Frontend**: React, React Router, Tailwind CSS, etc.
- **Backend**: Express, SQLite3, bcryptjs, jsonwebtoken, cors

### Step 2: Start the Backend Server

```bash
npm run server
```

Expected output:
```
Server running on http://localhost:5000
Connected to SQLite database
Database tables initialized
```

### Step 3: Start the Frontend (in another terminal)

```bash
npm run dev
```

Expected output:
```
VITE v5.0.8  ready in 123 ms

➜  Local:   http://localhost:5173/
```

### Step 4: Run Both Simultaneously (Optional)

```bash
npm run dev:all
```

This runs both server and frontend concurrently.

---

## 📊 Database Structure

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL (hashed with bcrypt),
  userType TEXT NOT NULL (student/teacher),
  email TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Submissions Table
```sql
CREATE TABLE submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER NOT NULL,
  projectId TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  submittedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id)
)
```

### Assignments Table
```sql
CREATE TABLE assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  teacherId INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  dueDate TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (teacherId) REFERENCES users(id)
)
```

### Projects Table
```sql
CREATE TABLE projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  dueDate TEXT NOT NULL,
  status TEXT DEFAULT 'active',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

---

## 🔌 API Endpoints

### Authentication

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "alice",
  "password": "password123",
  "userType": "student",
  "email": "alice@example.com"
}

Response:
{
  "success": true,
  "message": "Registration successful",
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "username": "alice",
    "userType": "student"
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "username": "alice",
  "password": "password123",
  "userType": "student"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "username": "alice",
    "userType": "student"
  }
}
```

#### Get All Users
```
GET /api/users

Response:
[
  {
    "id": 1,
    "username": "alice",
    "userType": "student",
    "email": "alice@example.com",
    "createdAt": "2025-11-29T10:00:00Z"
  },
  ...
]
```

### Submissions

#### Create Submission
```
POST /api/submissions
Content-Type: application/json

{
  "userId": 1,
  "projectId": "proj_1",
  "title": "Project Title",
  "description": "Project description"
}

Response:
{
  "success": true,
  "message": "Submission created",
  "id": 1
}
```

#### Get User Submissions
```
GET /api/submissions/:userId

Response:
[
  {
    "id": 1,
    "userId": 1,
    "projectId": "proj_1",
    "title": "Project Title",
    "description": "Description",
    "status": "pending",
    "submittedAt": "2025-11-29T10:00:00Z"
  },
  ...
]
```

#### Update Submission
```
PUT /api/submissions/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "status": "completed"
}

Response:
{
  "success": true,
  "message": "Submission updated"
}
```

#### Delete Submission
```
DELETE /api/submissions/:id

Response:
{
  "success": true,
  "message": "Submission deleted"
}
```

### Assignments

#### Create Assignment
```
POST /api/assignments
Content-Type: application/json

{
  "teacherId": 1,
  "title": "Assignment Title",
  "description": "Assignment description",
  "dueDate": "2025-12-15"
}

Response:
{
  "success": true,
  "message": "Assignment created",
  "id": 1
}
```

#### Get All Assignments
```
GET /api/assignments

Response:
[
  {
    "id": 1,
    "teacherId": 1,
    "title": "Assignment Title",
    "description": "Description",
    "dueDate": "2025-12-15",
    "teacherName": "Mam",
    "createdAt": "2025-11-29T10:00:00Z"
  },
  ...
]
```

#### Get Teacher Assignments
```
GET /api/assignments/teacher/:teacherId

Response: [assignments...]
```

#### Update Assignment
```
PUT /api/assignments/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "dueDate": "2025-12-20"
}

Response:
{
  "success": true,
  "message": "Assignment updated"
}
```

#### Delete Assignment
```
DELETE /api/assignments/:id

Response:
{
  "success": true,
  "message": "Assignment deleted"
}
```

### Projects

#### Get All Projects
```
GET /api/projects

Response:
[
  {
    "id": 1,
    "title": "Project Title",
    "description": "Description",
    "dueDate": "2025-12-15",
    "status": "active",
    "createdAt": "2025-11-29T10:00:00Z"
  },
  ...
]
```

#### Get Project by ID
```
GET /api/projects/:id

Response:
{
  "id": 1,
  "title": "Project Title",
  "description": "Description",
  "dueDate": "2025-12-15",
  "status": "active",
  "createdAt": "2025-11-29T10:00:00Z"
}
```

### Health Check

```
GET /api/health

Response:
{
  "status": "Server is running",
  "timestamp": "2025-11-29T10:00:00Z"
}
```

---

## 🔐 Security Features

### Password Hashing
- Uses bcryptjs with salt rounds of 10
- Passwords never stored in plain text
- Secure comparison to prevent timing attacks

### JWT Authentication
- Tokens expire in 7 days
- Stored in localStorage on frontend
- Sent in Authorization header for protected routes

### CORS
- Configured to allow frontend requests
- Prevents unauthorized cross-origin requests

### Input Validation
- All inputs validated on server
- Prevents SQL injection
- Validates data types and lengths

---

## 🧪 Testing the API

### Using cURL

#### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123",
    "userType": "student",
    "email": "test@example.com"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123",
    "userType": "student"
  }'
```

#### Get Users
```bash
curl http://localhost:5000/api/users
```

### Using Postman

1. Open Postman
2. Create new request
3. Set method to POST
4. Set URL to `http://localhost:5000/api/auth/register`
5. Set body to JSON:
```json
{
  "username": "testuser",
  "password": "password123",
  "userType": "student",
  "email": "test@example.com"
}
```
6. Click Send

---

## 📁 File Structure

```
Frontendproject/
├── server.js                 ← Backend server
├── database.db              ← SQLite database (auto-created)
├── src/
│   ├── services/
│   │   └── api.ts          ← API service for frontend
│   ├── pages/
│   │   ├── Login.tsx       ← Updated with backend integration
│   │   ├── Dashboard.tsx
│   │   └── Admin.tsx
│   └── ...
├── package.json            ← Updated with backend dependencies
└── ...
```

---

## 🔄 Frontend-Backend Flow

### Registration Flow
```
User fills form
    ↓
Frontend validates
    ↓
Calls authAPI.register()
    ↓
Backend validates
    ↓
Hash password with bcrypt
    ↓
Insert into database
    ↓
Generate JWT token
    ↓
Return token + user info
    ↓
Frontend saves to localStorage
    ↓
Redirect to dashboard/admin
```

### Login Flow
```
User enters credentials
    ↓
Frontend validates
    ↓
Calls authAPI.login()
    ↓
Backend finds user in database
    ↓
Compare password with hash
    ↓
Generate JWT token
    ↓
Return token + user info
    ↓
Frontend saves to localStorage
    ↓
Redirect to dashboard/admin
```

---

## ⚠️ Error Handling

### Backend Errors
- 400: Bad Request (missing fields, validation error)
- 401: Unauthorized (invalid credentials)
- 404: Not Found (resource doesn't exist)
- 500: Server Error

### Frontend Fallback
If backend is unavailable:
1. Try to use backend API
2. If connection fails, fall back to localStorage
3. Show appropriate error message
4. Allow user to continue with local data

---

## 🚀 Deployment

### Local Development
```bash
npm run dev:all
```

### Production Build
```bash
npm run build
```

### Deploy Frontend
- Build: `npm run build`
- Deploy `dist/` folder to Netlify, Vercel, or similar

### Deploy Backend
- Use services like Heroku, Railway, or AWS
- Update API_BASE_URL in `src/services/api.ts`
- Set up production database
- Configure environment variables

---

## 🔧 Configuration

### Change API URL
Edit `src/services/api.ts`:
```typescript
const API_BASE_URL = 'http://localhost:5000/api';
// Change to your production URL
```

### Change JWT Secret
Edit `server.js`:
```javascript
const JWT_SECRET = 'your-secret-key-change-in-production';
// Use environment variable in production
```

### Change Database Location
Edit `server.js`:
```javascript
const dbPath = path.join(__dirname, 'database.db');
// Change to your desired location
```

---

## 📊 Database Queries

### View All Users
```bash
sqlite3 database.db "SELECT * FROM users;"
```

### View All Submissions
```bash
sqlite3 database.db "SELECT * FROM submissions;"
```

### View All Assignments
```bash
sqlite3 database.db "SELECT * FROM assignments;"
```

### Delete Database (Reset)
```bash
rm database.db
# Restart server to recreate
```

---

## 🐛 Troubleshooting

### Port 5000 Already in Use
```bash
# Find process using port 5000
lsof -i :5000
# Kill process
kill -9 <PID>
```

### Database Lock Error
```bash
# Remove database and restart
rm database.db
npm run server
```

### CORS Error
- Ensure backend is running on port 5000
- Check CORS configuration in server.js
- Verify frontend URL is allowed

### Connection Refused
- Backend not running
- Wrong port number
- Firewall blocking connection

---

## 📞 Support

For issues:
1. Check backend console for errors
2. Check frontend console for errors
3. Verify database.db exists
4. Ensure ports 5000 and 5173 are available
5. Check network connectivity

---

## ✅ Verification Checklist

- [ ] Node.js installed
- [ ] Dependencies installed (`npm install`)
- [ ] Backend starts (`npm run server`)
- [ ] Frontend starts (`npm run dev`)
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Database.db file created
- [ ] API endpoints responding
- [ ] Fallback to localStorage works

---

## 🎉 Summary

Your project now has:
- ✅ Full backend with Express.js
- ✅ SQLite database
- ✅ User authentication with JWT
- ✅ Password hashing with bcrypt
- ✅ RESTful API endpoints
- ✅ Frontend-backend integration
- ✅ Fallback to localStorage
- ✅ Error handling
- ✅ Production-ready code

**Ready for development and deployment!** 🚀

---

**Version:** 1.0 - Backend Integration
**Date:** November 29, 2025
