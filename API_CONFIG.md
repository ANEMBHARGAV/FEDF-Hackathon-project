# API Configuration for Frontend

After deploying your backend, you need to update the API URL in your frontend code.

## Find API Endpoints in Your Code

Search for these patterns in your React components:
- `localhost:5000`
- `http://localhost`
- `API_URL`
- `fetch('/')`

## Common Files to Update

1. **src/pages/Index.tsx** - Login/Register
2. **src/pages/Dashboard.tsx** - Dashboard API calls
3. **src/pages/Admin.tsx** - Admin API calls
4. Any other component making API calls

## Update Pattern

### Before (Local Development)
```typescript
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username, password, userType })
});
```

### After (Deployed Backend)
```typescript
const BACKEND_URL = 'https://your-deployed-backend-url.com';

const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username, password, userType })
});
```

## Recommended Approach

Create a config file for API URLs:

**src/config/api.ts**
```typescript
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/api/auth/login`,
    REGISTER: `${API_BASE_URL}/api/auth/register`,
  },
  ASSIGNMENTS: {
    GET_ALL: `${API_BASE_URL}/api/assignments`,
    CREATE: `${API_BASE_URL}/api/assignments`,
  },
  SUBMISSIONS: {
    GET_ALL: `${API_BASE_URL}/api/submissions`,
    CREATE: `${API_BASE_URL}/api/submissions`,
  },
};
```

Then use it in components:
```typescript
import { API_ENDPOINTS } from '@/config/api';

const response = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
});
```

## Environment Variables (for Vite)

Create `.env.production` in your project root:
```
VITE_API_URL=https://your-deployed-backend-url.com
```

Then in your code:
```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
```

## Backend URLs by Platform

### Render.com
```
https://peerreview-backend.onrender.com
```

### Railway.app
```
https://peerreview-backend-production.up.railway.app
```

### Heroku
```
https://your-app-name.herokuapp.com
```

---

**After updating API URLs, rebuild and redeploy your frontend!**
