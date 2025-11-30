# Setup Instructions - Full Stack Project

## 🎯 Quick Setup (5 minutes)

### Step 1: Install Dependencies
```bash
cd Frontendproject
npm install
```

**What this does:**
- Installs all frontend dependencies (React, Tailwind, etc.)
- Installs all backend dependencies (Express, SQLite, etc.)
- Creates node_modules folder

### Step 2: Start Backend Server
```bash
npm run server
```

**Expected output:**
```
Server running on http://localhost:5000
Connected to SQLite database
Database tables initialized
```

**Keep this terminal open!**

### Step 3: Start Frontend (New Terminal)
```bash
npm run dev
```

**Expected output:**
```
VITE v5.0.8  ready in 123 ms

➜  Local:   http://localhost:5173/
```

### Step 4: Open in Browser
```
http://localhost:5173
```

**You should see the landing page!**

---

## ✅ Verify Everything Works

### 1. Check Backend Health
```bash
curl http://localhost:5000/api/health
```

Should return:
```json
{
  "status": "Server is running",
  "timestamp": "2025-11-29T10:00:00Z"
}
```

### 2. Test Registration
Go to http://localhost:5173 → Click "Start Collaborating" → Click "Register"

Fill form:
- Username: testuser
- Password: test123
- Confirm: test123
- Select: Student

Click "Create Account"

Should see: "Account created successfully! 🎉"

### 3. Test Login
Logout → Go back to login → Enter credentials → Click "Login"

Should redirect to dashboard

### 4. Check Database
```bash
sqlite3 database.db "SELECT * FROM users;"
```

Should show your test user

---

## 🚀 Alternative: Run Both Simultaneously

```bash
npm run dev:all
```

This runs both backend and frontend in one terminal using concurrently.

---

## 📁 Files Created

### Backend
- `server.js` - Express server with all API endpoints
- `database.db` - SQLite database (auto-created)

### Frontend
- `src/services/api.ts` - API service for backend communication
- Updated `src/pages/Login.tsx` - Backend integration

### Documentation
- `BACKEND_SETUP_GUIDE.md` - Detailed backend guide
- `FULL_STACK_IMPLEMENTATION.md` - Complete overview
- `SETUP_INSTRUCTIONS.md` - This file

---

## 🔧 Troubleshooting

### Port 5000 Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Then restart
npm run server
```

### Port 5173 Already in Use
```bash
# Vite will automatically use next available port
# Or specify port:
npm run dev -- --port 3000
```

### Module Not Found Error
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Database Lock Error
```bash
# Remove database and restart
rm database.db
npm run server
```

### CORS Error
- Ensure backend is running on port 5000
- Check browser console for exact error
- Verify API_BASE_URL in src/services/api.ts

---

## 📊 Project URLs

| Service | URL | Status |
|---------|-----|--------|
| Frontend | http://localhost:5173 | ✅ |
| Backend | http://localhost:5000 | ✅ |
| API Health | http://localhost:5000/api/health | ✅ |
| Database | database.db (local file) | ✅ |

---

## 🎯 Demo Credentials

### Pre-loaded Demo Users
These are automatically created in localStorage as fallback:

**Students:**
- bhargav / 1
- pavan / 2
- srikanth / 3

**Teachers:**
- Mam / 123

### Create New Users
Use the registration form to create new accounts.

---

## 🔄 Development Workflow

### 1. Make Frontend Changes
- Edit files in `src/`
- Vite auto-reloads
- Changes appear instantly

### 2. Make Backend Changes
- Edit `server.js`
- Restart backend: `npm run server`
- Changes take effect

### 3. Database Changes
- Edit database schema in `server.js`
- Delete `database.db`
- Restart backend to recreate

---

## 📝 Common Tasks

### View Database
```bash
sqlite3 database.db
```

Then:
```sql
SELECT * FROM users;
SELECT * FROM submissions;
SELECT * FROM assignments;
SELECT * FROM projects;
```

### Reset Database
```bash
rm database.db
npm run server
# Database will be recreated
```

### View Backend Logs
Check the terminal where you ran `npm run server`

### View Frontend Logs
Open browser DevTools → Console tab

---

## 🚀 Next Steps

### 1. Test Features
- [ ] Register new user
- [ ] Login with credentials
- [ ] Create submission
- [ ] Edit submission
- [ ] Delete submission
- [ ] Create assignment
- [ ] Edit assignment
- [ ] Delete assignment

### 2. Customize
- [ ] Change colors in tailwind.config.ts
- [ ] Add more pages
- [ ] Add more API endpoints
- [ ] Enhance UI

### 3. Deploy
- [ ] Build frontend: `npm run build`
- [ ] Deploy to Netlify/Vercel
- [ ] Deploy backend to Heroku/Railway
- [ ] Update API_BASE_URL

---

## 📞 Support

### Check Logs
1. **Backend errors** → Terminal where you ran `npm run server`
2. **Frontend errors** → Browser DevTools Console
3. **Database errors** → Check database.db exists

### Common Issues

**"Cannot find module"**
- Run `npm install`
- Restart servers

**"Connection refused"**
- Backend not running
- Wrong port number
- Check firewall

**"CORS error"**
- Backend not running
- Wrong API URL
- Check CORS config

**"Database locked"**
- Close other database connections
- Delete database.db
- Restart

---

## ✅ Checklist

- [ ] Node.js installed
- [ ] npm install completed
- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can access http://localhost:5173
- [ ] Can access http://localhost:5000/api/health
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can create submission
- [ ] Can view dashboard

---

## 🎉 You're Ready!

Your full-stack project is now set up and running!

### What You Have
✅ Frontend with React & TypeScript
✅ Backend with Express.js
✅ Database with SQLite
✅ User authentication
✅ CRUD operations
✅ API integration
✅ Error handling
✅ Fallback support

### What You Can Do
✅ Register users
✅ Login users
✅ Create submissions
✅ Create assignments
✅ Manage data
✅ Track progress

### What's Next
✅ Customize features
✅ Add more pages
✅ Deploy to production
✅ Scale the application

---

## 📚 Documentation

For detailed information, see:
- **BACKEND_SETUP_GUIDE.md** - Backend & API details
- **FULL_STACK_IMPLEMENTATION.md** - Complete overview
- **DYNAMIC_LOGIN_SYSTEM.md** - Login system
- **QUICK_START.md** - Quick reference

---

**Version:** 1.0
**Date:** November 29, 2025
**Status:** ✅ Ready to Use

**Happy coding! 🚀**
