# Quick Reference Card - Complete System

## 🚀 Start the System (3 Commands)

```bash
# Terminal 1: Install
npm install

# Terminal 2: Backend
npm run server

# Terminal 3: Frontend
npm run dev
```

## 🌐 Access URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |
| API Health | http://localhost:5000/api/health |

## 👤 Demo Credentials

| Username | Password | Role |
|----------|----------|------|
| bhargav | 1 | Student |
| pavan | 2 | Student |
| srikanth | 3 | Student |
| Mam | 123 | Teacher |

## 📝 Create New Account

1. Go to http://localhost:5173
2. Click "Start Collaborating"
3. Click "Don't have an account? Register"
4. Fill form and click "Create Account"
5. Account stored permanently

## 🔌 API Endpoints

### Auth
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login user
- `GET /api/users` - Get all users

### Submissions
- `POST /api/submissions` - Create
- `GET /api/submissions/:userId` - Read
- `PUT /api/submissions/:id` - Update
- `DELETE /api/submissions/:id` - Delete

### Assignments
- `POST /api/assignments` - Create
- `GET /api/assignments` - Read all
- `PUT /api/assignments/:id` - Update
- `DELETE /api/assignments/:id` - Delete

### Projects
- `GET /api/projects` - Get all
- `GET /api/projects/:id` - Get one

## 💾 Database

```bash
# View users
sqlite3 database.db "SELECT * FROM users;"

# View submissions
sqlite3 database.db "SELECT * FROM submissions;"

# View assignments
sqlite3 database.db "SELECT * FROM assignments;"

# Reset database
rm database.db
npm run server
```

## 📊 File Structure

```
Frontendproject/
├── server.js                 ← Backend
├── database.db              ← Database
├── src/
│   ├── services/api.ts      ← API calls
│   ├── pages/
│   │   ├── Index.tsx        ← Landing
│   │   ├── Login.tsx        ← Auth
│   │   ├── Dashboard.tsx    ← Student
│   │   └── Admin.tsx        ← Teacher
│   └── ...
├── package.json
└── Documentation files
```

## 🔐 Security

- ✅ Passwords hashed with bcryptjs
- ✅ JWT tokens (7-day expiration)
- ✅ Input validation (frontend + backend)
- ✅ CORS protection
- ✅ SQL injection prevention

## 🧪 Test Registration

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "test123",
    "userType": "student"
  }'
```

## 🧪 Test Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "test123",
    "userType": "student"
  }'
```

## 📱 Features

### Frontend
- ✅ Landing page
- ✅ Login/Register
- ✅ Student dashboard
- ✅ Teacher admin
- ✅ Responsive design
- ✅ Smooth animations

### Backend
- ✅ Express.js server
- ✅ SQLite database
- ✅ JWT authentication
- ✅ Password hashing
- ✅ RESTful API
- ✅ Error handling

### Database
- ✅ Users table
- ✅ Submissions table
- ✅ Assignments table
- ✅ Projects table

## 📚 Documentation

- SETUP_INSTRUCTIONS.md
- BACKEND_SETUP_GUIDE.md
- FULL_STACK_IMPLEMENTATION.md
- ACCOUNT_CREATION_GUIDE.md
- VERIFICATION_OUTPUT.md

## ⚡ Common Commands

```bash
# Run both servers
npm run dev:all

# Build frontend
npm run build

# Preview build
npm run preview

# Lint code
npm run lint
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 5000 in use | `lsof -i :5000` then `kill -9 <PID>` |
| Port 5173 in use | Vite uses next available port |
| Database error | `rm database.db` then restart |
| Module not found | `npm install` |
| CORS error | Check backend is running |

## ✅ Verification

- [ ] Backend running on 5000
- [ ] Frontend running on 5173
- [ ] Can access landing page
- [ ] Can register account
- [ ] Can login
- [ ] Can create submissions
- [ ] Can create assignments
- [ ] Database has data

## 🎯 Next Steps

1. Test account creation
2. Create multiple accounts
3. Test login/logout
4. Create submissions
5. Create assignments
6. Deploy to production

## 📞 Quick Help

**Backend won't start?**
- Check Node.js installed
- Check port 5000 available
- Check dependencies installed

**Frontend won't load?**
- Check backend running
- Check port 5173 available
- Check browser cache cleared

**Can't login?**
- Check username/password
- Check user type matches
- Check database has user

**Account not saving?**
- Check backend running
- Check database.db exists
- Check localStorage enabled

---

**Everything is ready to use!** 🚀

For detailed information, see documentation files.
