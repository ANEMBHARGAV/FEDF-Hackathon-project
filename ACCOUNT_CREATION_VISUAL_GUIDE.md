# Account Creation - Visual Guide & Flow Diagrams

## 🎯 Visual User Flow

### Step-by-Step Registration Process

```
┌─────────────────────────────────────────────────────────┐
│                   LANDING PAGE                          │
│                                                          │
│  "Enhance Learning Through Peer Collaboration"          │
│                                                          │
│  [Start Collaborating] [Teacher Login]                  │
│                                                          │
│  Features & Benefits displayed                          │
│                                                          │
│  [Start as Student] [Start as Teacher]                  │
└─────────────────────────────────────────────────────────┘
                          ↓
                    User clicks button
                          ↓
┌─────────────────────────────────────────────────────────┐
│                    LOGIN PAGE                           │
│                                                          │
│  PeerReview                                             │
│  Student Collaboration Platform                         │
│                                                          │
│  Login As: [Student] [Teacher]                          │
│                                                          │
│  Username: [________________]                           │
│  Password: [________________] [👁]                      │
│                                                          │
│  Demo Credentials:                                      │
│  • bhargav / 1                                          │
│  • pavan / 2                                            │
│  • srikanth / 3                                         │
│                                                          │
│  [Login]                                                │
│                                                          │
│  Don't have account? Register ← USER CLICKS HERE       │
└─────────────────────────────────────────────────────────┘
                          ↓
                  Form switches mode
                          ↓
┌─────────────────────────────────────────────────────────┐
│                 REGISTRATION PAGE                       │
│                                                          │
│  PeerReview                                             │
│  Create Your Account                                    │
│                                                          │
│  Login As: [Student] [Teacher]                          │
│                                                          │
│  Username: [alice                                    ]  │
│  ✓ Valid (2+ characters)                                │
│                                                          │
│  Password: [••••••••••]  [👁]                           │
│  ✓ Password entered                                     │
│                                                          │
│  Confirm Password: [••••••••••]  [👁]                   │
│  ✓ Passwords match                                      │
│                                                          │
│  [Create Account]                                       │
│                                                          │
│  Already have account? Login                            │
└─────────────────────────────────────────────────────────┘
                          ↓
                 User fills form
                          ↓
┌─────────────────────────────────────────────────────────┐
│              VALIDATION & CREATION                      │
│                                                          │
│  Frontend validates:                                    │
│  ✓ Username: alice (2+ chars)                           │
│  ✓ Password: match confirmed                            │
│  ✓ User type: student selected                          │
│                                                          │
│  Backend processes:                                     │
│  ✓ Check username unique                                │
│  ✓ Hash password with bcrypt                            │
│  ✓ Insert into database                                 │
│  ✓ Generate JWT token                                   │
│  ✓ Create session                                       │
│                                                          │
│  Database stores:                                       │
│  ✓ id: 5                                                │
│  ✓ username: alice                                      │
│  ✓ password: $2a$10$...hashed...                        │
│  ✓ userType: student                                    │
│  ✓ createdAt: 2025-11-29T10:00:00Z                      │
│                                                          │
│  localStorage stores:                                   │
│  ✓ userType: student                                    │
│  ✓ username: alice                                      │
│  ✓ userId: 5                                            │
│  ✓ token: eyJhbGc...                                    │
│  ✓ loginTime: 2025-11-29T10:00:00Z                      │
└─────────────────────────────────────────────────────────┘
                          ↓
              Account created successfully!
                          ↓
┌─────────────────────────────────────────────────────────┐
│              SUCCESS MESSAGE                            │
│                                                          │
│  🎉 Account created successfully!                       │
│  🎉 Welcome, alice!                                     │
│                                                          │
│  Redirecting to dashboard...                            │
└─────────────────────────────────────────────────────────┘
                          ↓
              Automatic redirect
                          ↓
┌─────────────────────────────────────────────────────────┐
│                  STUDENT DASHBOARD                      │
│                                                          │
│  Welcome, alice!                                        │
│  [Logout]                                               │
│                                                          │
│  Active Projects: 3                                     │
│  Pending Reviews: 2                                     │
│  Completed: 1                                           │
│                                                          │
│  [Submit Assignment]                                    │
│                                                          │
│  Your Submissions:                                      │
│  (empty - ready to submit)                              │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 🔄 Complete Data Flow

### Registration Data Flow

```
USER INPUT
    ↓
┌─────────────────────────────┐
│ Frontend Form               │
│ - username: alice           │
│ - password: pass123         │
│ - confirmPassword: pass123  │
│ - userType: student         │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Frontend Validation         │
│ - Username 2+ chars? ✓      │
│ - Passwords match? ✓        │
│ - User type selected? ✓     │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ API Call                    │
│ POST /api/auth/register     │
│ {                           │
│   username: "alice",        │
│   password: "pass123",      │
│   userType: "student"       │
│ }                           │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Backend Validation          │
│ - Username unique? ✓        │
│ - Password valid? ✓         │
│ - User type valid? ✓        │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Password Hashing            │
│ bcrypt.hash(password, 10)   │
│ Result:                     │
│ $2a$10$...hashed...         │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Database Insert             │
│ INSERT INTO users           │
│ (username, password,        │
│  userType, createdAt)       │
│ VALUES (...)                │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ JWT Token Generation        │
│ jwt.sign({                  │
│   id: 5,                    │
│   username: "alice",        │
│   userType: "student"       │
│ }, SECRET, {                │
│   expiresIn: "7d"           │
│ })                          │
│ Result: eyJhbGc...          │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Response to Frontend        │
│ {                           │
│   success: true,            │
│   token: "eyJhbGc...",      │
│   user: {                   │
│     id: 5,                  │
│     username: "alice",      │
│     userType: "student"     │
│   }                         │
│ }                           │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Frontend Session Creation   │
│ localStorage.setItem(       │
│   "userType", "student"     │
│ )                           │
│ localStorage.setItem(       │
│   "username", "alice"       │
│ )                           │
│ localStorage.setItem(       │
│   "token", "eyJhbGc..."     │
│ )                           │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Redirect to Dashboard       │
│ navigate("/dashboard")      │
└─────────────────────────────┘
    ↓
USER LOGGED IN & ACTIVE
```

---

## 🔐 Password Security Flow

```
USER ENTERS PASSWORD
    ↓
"pass123"
    ↓
┌─────────────────────────────┐
│ bcryptjs.hash()             │
│ - Generate random salt      │
│ - Apply hash function       │
│ - Repeat 10 times           │
│ - Create hash               │
└─────────────────────────────┘
    ↓
HASHED PASSWORD
    ↓
$2a$10$N9qo8uLOickgx2ZMRZoMye...
    ↓
┌─────────────────────────────┐
│ Store in Database           │
│ INSERT INTO users           │
│ password = $2a$10$...       │
└─────────────────────────────┘
    ↓
LATER: USER LOGS IN
    ↓
USER ENTERS PASSWORD
    ↓
"pass123"
    ↓
┌─────────────────────────────┐
│ bcryptjs.compare()          │
│ - Compare input with hash   │
│ - Apply same hash function  │
│ - Check if match            │
└─────────────────────────────┘
    ↓
MATCH? ✓
    ↓
LOGIN SUCCESSFUL
```

---

## 📊 Database Storage Visualization

### Users Table After Multiple Registrations

```
┌─────┬──────────┬─────────────────────────────────┬──────────┬──────────────────┐
│ id  │ username │ password (hashed)               │ userType │ createdAt        │
├─────┼──────────┼─────────────────────────────────┼──────────┼──────────────────┤
│ 1   │ bhargav  │ $2a$10$...demo...               │ student  │ 2025-11-29 10:00 │
│ 2   │ pavan    │ $2a$10$...demo...               │ student  │ 2025-11-29 10:00 │
│ 3   │ srikanth │ $2a$10$...demo...               │ student  │ 2025-11-29 10:00 │
│ 4   │ Mam      │ $2a$10$...demo...               │ teacher  │ 2025-11-29 10:00 │
│ 5   │ alice    │ $2a$10$N9qo8uLOickgx2ZMRZoMye... │ student  │ 2025-11-29 11:15 │
│ 6   │ bob      │ $2a$10$aB1cD2eF3gH4iJ5kL6mN7oP... │ teacher  │ 2025-11-29 11:20 │
│ 7   │ charlie  │ $2a$10$qR9sT8uV7wX6yZ5aB4cD3eF... │ student  │ 2025-11-29 11:25 │
└─────┴──────────┴─────────────────────────────────┴──────────┴──────────────────┘

Total Accounts: 7
- Demo Users: 4
- Created by Users: 3
```

---

## 🔄 Login Flow After Account Creation

```
USER VISITS LOGIN PAGE
    ↓
┌─────────────────────────────┐
│ Login Form                  │
│ - Select: Student           │
│ - Username: alice           │
│ - Password: pass123         │
│ - Click: Login              │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Frontend Validation         │
│ - Username entered? ✓       │
│ - Password entered? ✓       │
│ - User type selected? ✓     │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ API Call                    │
│ POST /api/auth/login        │
│ {                           │
│   username: "alice",        │
│   password: "pass123",      │
│   userType: "student"       │
│ }                           │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Backend Query               │
│ SELECT * FROM users         │
│ WHERE username = "alice"    │
│ AND userType = "student"    │
│                             │
│ Result: User found ✓        │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Password Verification       │
│ bcryptjs.compare(           │
│   inputPassword,            │
│   storedHash                │
│ )                           │
│                             │
│ Result: Match ✓             │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ JWT Token Generation        │
│ jwt.sign({                  │
│   id: 5,                    │
│   username: "alice",        │
│   userType: "student"       │
│ }, SECRET)                  │
│                             │
│ Result: eyJhbGc...          │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Response                    │
│ {                           │
│   success: true,            │
│   token: "eyJhbGc...",      │
│   user: {                   │
│     id: 5,                  │
│     username: "alice",      │
│     userType: "student"     │
│   }                         │
│ }                           │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Session Created             │
│ localStorage.setItem(       │
│   "token", "eyJhbGc..."     │
│ )                           │
│ localStorage.setItem(       │
│   "userType", "student"     │
│ )                           │
│ localStorage.setItem(       │
│   "username", "alice"       │
│ )                           │
└─────────────────────────────┘
    ↓
┌─────────────────────────────┐
│ Redirect                    │
│ navigate("/dashboard")      │
└─────────────────────────────┘
    ↓
USER LOGGED IN
```

---

## 📱 UI States

### Registration Form - Empty State
```
┌──────────────────────────────────┐
│ PeerReview                       │
│ Create Your Account              │
├──────────────────────────────────┤
│                                  │
│ Login As                         │
│ [Student] [Teacher]              │
│                                  │
│ Username                         │
│ [                              ] │
│                                  │
│ Password                         │
│ [                              ] │
│                                  │
│ Confirm Password                 │
│ [                              ] │
│                                  │
│ [Create Account] (disabled)      │
│                                  │
│ Already have account? Login      │
│                                  │
└──────────────────────────────────┘
```

### Registration Form - Filled State
```
┌──────────────────────────────────┐
│ PeerReview                       │
│ Create Your Account              │
├──────────────────────────────────┤
│                                  │
│ Login As                         │
│ [Student] [Teacher]              │
│                                  │
│ Username                         │
│ [alice                         ] │
│ ✓ Valid                          │
│                                  │
│ Password                         │
│ [••••••••••]  [👁]               │
│                                  │
│ Confirm Password                 │
│ [••••••••••]  [👁]               │
│ ✓ Passwords match                │
│                                  │
│ [Create Account] (enabled)       │
│                                  │
│ Already have account? Login      │
│                                  │
└──────────────────────────────────┘
```

### Registration Form - Error State
```
┌──────────────────────────────────┐
│ PeerReview                       │
│ Create Your Account              │
├──────────────────────────────────┤
│                                  │
│ Username                         │
│ [alice                         ] │
│ ❌ Username already exists       │
│                                  │
│ Password                         │
│ [••••••••••]  [👁]               │
│                                  │
│ Confirm Password                 │
│ [••••••••••]  [👁]               │
│ ❌ Passwords do not match        │
│                                  │
│ [Create Account] (disabled)      │
│                                  │
│ Already have account? Login      │
│                                  │
└──────────────────────────────────┘
```

---

## 🎯 Multiple Account Creation Flow

```
ACCOUNT 1: alice (Student)
    ↓
Create & Store
    ↓
ACCOUNT 2: bob (Teacher)
    ↓
Create & Store
    ↓
ACCOUNT 3: charlie (Student)
    ↓
Create & Store
    ↓
DATABASE NOW HAS:
┌─────────────────────────────────┐
│ Users Table                     │
├─────────────────────────────────┤
│ 1. bhargav (demo)               │
│ 2. pavan (demo)                 │
│ 3. srikanth (demo)              │
│ 4. Mam (demo)                   │
│ 5. alice (created)              │
│ 6. bob (created)                │
│ 7. charlie (created)            │
└─────────────────────────────────┘
    ↓
EACH CAN LOGIN INDEPENDENTLY
    ↓
alice → Dashboard (Student)
bob → Admin Panel (Teacher)
charlie → Dashboard (Student)
```

---

## 🔐 Security Layers

```
LAYER 1: Frontend Validation
├─ Username 2+ characters
├─ Password confirmation
├─ User type selection
└─ Real-time feedback

LAYER 2: Backend Validation
├─ Username uniqueness check
├─ Input sanitization
├─ Data type validation
└─ Business logic validation

LAYER 3: Database Security
├─ Password hashing (bcrypt)
├─ Unique constraints
├─ Foreign key relationships
└─ Timestamps

LAYER 4: Session Security
├─ JWT tokens
├─ Token expiration (7 days)
├─ localStorage storage
└─ Secure comparison
```

---

## 📈 Account Growth

```
Time    Accounts    Storage
────────────────────────────
Start   4 (demo)    ~1KB
+1hr    7           ~2KB
+1day   25          ~5KB
+1week  100         ~20KB
+1month 500         ~100KB
+1year  5000        ~1MB

All stored permanently in database!
```

---

## ✅ Verification Checklist

- [x] "Don't have an account?" link visible
- [x] Registration form appears on click
- [x] Form validation works
- [x] Account creation successful
- [x] Account stored in database
- [x] Account stored in localStorage
- [x] Can login with created account
- [x] Multiple accounts can be created
- [x] Duplicate username prevention works
- [x] Password hashing works
- [x] Session management works

---

**Your system now supports unlimited account creation with permanent storage!** 🎉

---

For more information:
- ACCOUNT_CREATION_GUIDE.md - Detailed guide
- SETUP_INSTRUCTIONS.md - Setup guide
- BACKEND_SETUP_GUIDE.md - Backend details
