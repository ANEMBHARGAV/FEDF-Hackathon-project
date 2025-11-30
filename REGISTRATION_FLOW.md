# Registration & Login Flow - Visual Guide

## 🎯 Complete User Journey

### New User Registration Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     LOGIN PAGE                              │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ PeerReview                                           │  │
│  │ Student Collaboration Platform                       │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  User clicks "Don't have an account? Register"              │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ ✓ Form switches to REGISTRATION MODE                │  │
│  │ ✓ Heading changes to "Create Your Account"          │  │
│  │ ✓ Confirm password field appears                    │  │
│  │ ✓ Demo credentials hidden                           │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ SELECT USER TYPE                                     │  │
│  │ [Student] [Teacher]                                  │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ ENTER USERNAME                                       │  │
│  │ [alice                                     ]         │  │
│  │ ✓ Valid (2+ characters)                             │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ ENTER PASSWORD                                       │  │
│  │ [••••••••••]  [👁]                                   │  │
│  │ ✓ Password entered                                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ CONFIRM PASSWORD                                     │  │
│  │ [••••••••••]  [👁]                                   │  │
│  │ ✓ Passwords match                                    │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ VALIDATION CHECK                                     │  │
│  │ ✓ Username valid (2+ chars)                          │  │
│  │ ✓ Username unique (not in database)                  │  │
│  │ ✓ Password entered                                   │  │
│  │ ✓ Passwords match                                    │  │
│  │ ✓ User type selected                                 │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ CLICK "Create Account"                               │  │
│  │ [⏳ Creating Account...]                              │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ ACCOUNT CREATED ✓                                    │  │
│  │ ✓ User saved to localStorage                         │  │
│  │ ✓ Session created                                    │  │
│  │ ✓ Toast: "Account created! Welcome, alice! 🎉"      │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ REDIRECT                                             │  │
│  │ Student → /dashboard                                 │  │
│  │ Teacher → /admin                                     │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔑 Existing User Login Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     LOGIN PAGE                              │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ PeerReview                                           │  │
│  │ Student Collaboration Platform                       │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ SELECT USER TYPE                                     │  │
│  │ [Student] [Teacher]                                  │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ ENTER USERNAME                                       │  │
│  │ [bhargav                                   ]         │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ ENTER PASSWORD                                       │  │
│  │ [••]  [👁]                                           │  │
│  │ Demo: bhargav / 1                                    │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ CLICK "Login"                                        │  │
│  │ [⏳ Logging in...]                                    │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ AUTHENTICATE                                         │  │
│  │ ✓ Find user in database                              │  │
│  │ ✓ Verify password matches                            │  │
│  │ ✓ Session created                                    │  │
│  │ ✓ Toast: "Welcome, bhargav! 🎉"                      │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ REDIRECT                                             │  │
│  │ Student → /dashboard                                 │  │
│  │ Teacher → /admin                                     │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## ❌ Error Scenarios

### Scenario 1: Duplicate Username

```
┌─────────────────────────────────────────────────────────────┐
│ REGISTRATION FORM                                           │
│                                                              │
│ Username: [alice                                   ]         │
│ Password: [••••••••••]                                       │
│ Confirm:  [••••••••••]                                       │
│                                                              │
│ Click "Create Account"                                      │
│                          ↓                                   │
│ ❌ ERROR: "Username already exists"                          │
│ ❌ Toast: "Username already exists. Choose different one."   │
│ ❌ Form remains, user can try again                          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Scenario 2: Passwords Don't Match

```
┌─────────────────────────────────────────────────────────────┐
│ REGISTRATION FORM                                           │
│                                                              │
│ Username: [bob                                     ]         │
│ Password: [pass123                                 ]         │
│ Confirm:  [pass456                                 ]         │
│           ❌ Error: "Passwords do not match"                 │
│                                                              │
│ Submit button disabled until fixed                          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Scenario 3: Invalid Login

```
┌─────────────────────────────────────────────────────────────┐
│ LOGIN FORM                                                  │
│                                                              │
│ Username: [wronguser                               ]         │
│ Password: [wrongpass                               ]         │
│                                                              │
│ Click "Login"                                               │
│                          ↓                                   │
│ ❌ ERROR: "Invalid credentials"                              │
│ ❌ Toast: "Invalid credentials. Please check and try again." │
│ ❌ Password cleared, user can retry                          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 State Transitions

### Mode Switching

```
LOGIN MODE                          REGISTER MODE
    ↓                                    ↓
┌─────────────────┐              ┌──────────────────┐
│ Show Login Form │              │ Show Register    │
│ Hide Confirm    │              │ Show Confirm     │
│ Show Demo Creds │              │ Hide Demo Creds  │
│ "Login" button  │              │ "Create Account" │
└─────────────────┘              │ button           │
    ↑                            └──────────────────┘
    │                                    ↑
    └────────────────────────────────────┘
         User clicks toggle link
```

### Form State

```
EMPTY                VALIDATING              VALID
   ↓                     ↓                      ↓
┌──────────┐         ┌──────────┐         ┌──────────┐
│ All      │  Type   │ Real-time│  Valid  │ Submit   │
│ fields   │ ──────→ │ feedback │ ──────→ │ enabled  │
│ empty    │         │ shown    │         │          │
└──────────┘         └──────────┘         └──────────┘
                          ↑
                    Validation on blur
                    or on change
```

---

## 🔄 Data Flow

### Registration Data Flow

```
USER INPUT
    ↓
┌─────────────────────────────────────┐
│ React State                         │
│ - username                          │
│ - password                          │
│ - confirmPassword                   │
│ - userType                          │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Validation                          │
│ - Check uniqueness                  │
│ - Verify passwords match            │
│ - Validate length                   │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Create User Object                  │
│ {                                   │
│   username: "alice",                │
│   password: "alice123",             │
│   userType: "student"               │
│ }                                   │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Save to State                       │
│ setUsers([...users, newUser])       │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Auto-Save to localStorage           │
│ localStorage.setItem("users", ...)  │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Create Session                      │
│ localStorage.setItem("userType", ..)│
│ localStorage.setItem("username", ..)│
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Redirect                            │
│ /dashboard or /admin                │
└─────────────────────────────────────┘
```

---

## 🎨 UI State Examples

### Login Mode - Empty

```
┌──────────────────────────────────────┐
│         PeerReview                   │
│ Student Collaboration Platform       │
├──────────────────────────────────────┤
│                                      │
│ Login As                             │
│ [Student] [Teacher]                  │
│                                      │
│ Username                             │
│ [                                  ] │
│                                      │
│ Password                             │
│ [                                  ] │
│                                      │
│ Demo Credentials:                    │
│ • bhargav / 1                        │
│ • pavan / 2                          │
│ • srikanth / 3                       │
│                                      │
│ [        Login        ]              │
│                                      │
│ Don't have account? Register         │
│                                      │
└──────────────────────────────────────┘
```

### Register Mode - Filled

```
┌──────────────────────────────────────┐
│         PeerReview                   │
│ Create Your Account                  │
├──────────────────────────────────────┤
│                                      │
│ Login As                             │
│ [Student] [Teacher]                  │
│                                      │
│ Username                             │
│ [alice                             ] │
│ ✓ Valid                              │
│                                      │
│ Password                             │
│ [••••••••••]  [👁]                   │
│                                      │
│ Confirm Password                     │
│ [••••••••••]  [👁]                   │
│ ✓ Passwords match                    │
│                                      │
│ [   Create Account   ]               │
│                                      │
│ Already have account? Login          │
│                                      │
└──────────────────────────────────────┘
```

---

## 📱 Mobile View

```
┌─────────────────────┐
│    PeerReview       │
│ Create Your Account │
├─────────────────────┤
│                     │
│ Login As            │
│ [Student]           │
│ [Teacher]           │
│                     │
│ Username            │
│ [alice            ] │
│ ✓ Valid             │
│                     │
│ Password            │
│ [••••••••••] [👁]   │
│                     │
│ Confirm Password    │
│ [••••••••••] [👁]   │
│ ✓ Match             │
│                     │
│ [Create Account]    │
│                     │
│ Already have        │
│ account? Login      │
│                     │
└─────────────────────┘
```

---

## 🔐 Security Flow

```
USER REGISTRATION
    ↓
┌─────────────────────────────────────┐
│ Client-Side Validation              │
│ - Username length check             │
│ - Password confirmation             │
│ - Duplicate check                   │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Data Stored in localStorage         │
│ (Plain text - for demo)             │
│ Production: Use hashing             │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Session Created                     │
│ - userType stored                   │
│ - username stored                   │
│ - loginTime stored                  │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│ Protected Routes Check              │
│ - Verify session exists             │
│ - Verify user type                  │
│ - Redirect if not authorized        │
└─────────────────────────────────────┘
```

---

## 📈 User Database Growth

```
Initial State (First Load)
└─ 4 Demo Users
   ├─ bhargav (student)
   ├─ pavan (student)
   ├─ srikanth (student)
   └─ Mam (teacher)

After User 1 Registers
└─ 5 Users
   ├─ 4 Demo Users
   └─ alice (student)

After User 2 Registers
└─ 6 Users
   ├─ 4 Demo Users
   ├─ alice (student)
   └─ bob_teacher (teacher)

... Unlimited Growth ...

After 1000 Users
└─ 1004 Users
   ├─ 4 Demo Users
   └─ 1000 Registered Users
```

---

## ✅ Validation Checklist

### Registration Validation

```
✓ Username
  ├─ Required
  ├─ 2+ characters
  └─ Must be unique

✓ Password
  ├─ Required
  └─ Any length

✓ Confirm Password
  ├─ Required
  └─ Must match password

✓ User Type
  ├─ Required
  └─ Student or Teacher
```

### Login Validation

```
✓ Username
  ├─ Required
  └─ Must exist in database

✓ Password
  ├─ Required
  └─ Must match stored password

✓ User Type
  ├─ Required
  └─ Must match user's role
```

---

## 🎯 Summary

Your Login page now provides:

✅ **Registration Flow** - Self-service account creation
✅ **Login Flow** - Authenticate existing users
✅ **Error Handling** - Clear error messages
✅ **Validation** - Real-time feedback
✅ **Data Persistence** - localStorage integration
✅ **Professional UX** - Smooth animations
✅ **Unlimited Users** - Scalable architecture

**Any number of people can now register and access the platform!** 🚀

---

**Version:** 2.0 - Multi-User System
**Last Updated:** November 29, 2025
