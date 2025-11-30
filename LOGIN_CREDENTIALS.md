# PeerReview Platform - Login Credentials

## 🎓 Student Credentials

| Username | Password |
|----------|----------|
| bhargav  | 1        |
| pavan    | 2        |
| srikanth | 3        |

## 👨‍🏫 Teacher Credentials

| Username | Password |
|----------|----------|
| Mam      | 123      |

## 🚀 How to Access

1. **Home Page**: Navigate to `http://localhost:5173/`
2. **Login Page**: Click "Start Collaborating" or "Teacher Login" button
3. **Select User Type**: Choose between "Student" or "Teacher"
4. **Enter Credentials**: Use the credentials from the tables above
5. **Dashboard**: After login, you'll be redirected to your dashboard

## 📋 Features

### Student Dashboard
- View assigned projects
- Submit work and get reviews
- Provide peer feedback
- Track project progress
- View recent feedback

### Teacher Dashboard
- Create new assignments
- Monitor student progress
- View project completion rates
- Track recent activity
- Manage peer review assignments

## 🔐 Security Features

- **Protected Routes**: Only logged-in users can access dashboards
- **User Type Validation**: Students and teachers have separate access
- **Session Storage**: User info stored in localStorage
- **Logout Functionality**: Clear session and return to login

## 📝 Demo Credentials Info

The demo credentials are displayed on the login page for easy reference:
- **Students**: bhargav (1), pavan (2), srikanth (3)
- **Teachers**: Mam (123)

## 🔄 Navigation

After login:
- **Students** → Redirected to `/dashboard`
- **Teachers** → Redirected to `/admin`
- **Logout** → Redirected to `/login`

---

**Note**: This is a demo application with hardcoded credentials for testing purposes.
