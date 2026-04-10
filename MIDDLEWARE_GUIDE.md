# Authentication & Route Protection Guide

## 🔒 How It Works

Your app now has **automatic route protection** based on authentication status:

### Flow Diagram:

```
User visits page
      ↓
Middleware checks token
      ↓
┌─────────────┬─────────────┐
│   Has Token │  No Token   │
└─────────────┴─────────────┘
      ↓              ↓
Protected Pages   Login Page
  (/, /trips)    (/login)
```

---

## 📁 Middleware Files Created

### 1. `middleware/auth.ts` - **Protect Routes**
Requires authentication to access the page.

```typescript
export default defineNuxtRouteMiddleware((to, from) => {
  const token = useCookie('auth_token')
  
  if (!token.value) {
    return navigateTo('/login')
  }
})
```

**Usage:**
```vue
<script setup>
definePageMeta({
  middleware: 'auth' // ← Must be logged in
})
</script>
```

---

### 2. `middleware/guest.ts` - **Redirect if Logged In**
Prevents logged-in users from accessing login/register pages.

```typescript
export default defineNuxtRouteMiddleware((to, from) => {
  const token = useCookie('auth_token')
  
  if (token.value) {
    return navigateTo('/')
  }
})
```

**Usage:**
```vue
<script setup>
definePageMeta({
  middleware: 'guest' // ← Only for non-logged-in users
})
</script>
```

---

## 📄 Pages Configuration

### **Protected Pages** (Require Login)

```vue
<!-- pages/index.vue -->
<script setup>
definePageMeta({
  middleware: 'auth' // ← User MUST be logged in
})
</script>

<template>
  <div>Dashboard - Only for authenticated users</div>
</template>
```

**Examples:**
- `pages/index.vue` - Home/Dashboard
- `pages/trips/index.vue` - Trips list
- `pages/profile.vue` - User profile
- Any page that needs authentication

---

### **Public Pages** (Login/Register)

```vue
<!-- pages/login.vue -->
<script setup>
definePageMeta({
  middleware: 'guest' // ← Redirects to home if already logged in
})
</script>

<template>
  <div>Login Form</div>
</template>
```

**Examples:**
- `pages/login.vue` ✅
- `pages/registration.vue` ✅
- Pages that logged-in users shouldn't see

---

### **Truly Public Pages** (No Middleware)

```vue
<!-- pages/about.vue -->
<script setup>
// No middleware = accessible to everyone
</script>

<template>
  <div>About Us - Everyone can see this</div>
</template>
```

**Examples:**
- `pages/about.vue` - About page
- `pages/terms.vue` - Terms & Conditions
- Pages accessible to everyone

---

## 🎯 Real-World Scenarios

### Scenario 1: User Not Logged In

```
User visits "/" (home page)
↓
Middleware checks token → No token found
↓
Automatically redirected to "/login"
```

### Scenario 2: User Already Logged In

```
User visits "/login"
↓
Middleware checks token → Token found!
↓
Automatically redirected to "/" (home)
```

### Scenario 3: User Logs In

```
User submits login form
↓
authStore.login() → Success
↓
Token saved to cookie
↓
router.push('/') → Home page
↓
Middleware checks token → Token found!
↓
Access granted ✅
```

### Scenario 4: User Logs Out

```
User clicks "Logout" button
↓
authStore.logout() → Token deleted
↓
router.push('/login')
↓
If user tries to access "/" → Redirected to "/login"
```

---

## 🔧 How to Add Middleware to Pages

### Single Middleware:
```vue
<script setup>
definePageMeta({
  middleware: 'auth'
})
</script>
```

### Multiple Middlewares:
```vue
<script setup>
definePageMeta({
  middleware: ['auth', 'admin'] // Run both checks
})
</script>
```

### Anonymous Middleware:
```vue
<script setup>
definePageMeta({
  middleware: (to, from) => {
    // Custom logic here
    if (someCondition) {
      return navigateTo('/somewhere')
    }
  }
})
</script>
```

---

## 🛡️ Global vs Route Middleware

### **Route Middleware** (Current Setup ✅)
- Defined per-page with `definePageMeta()`
- Choose which pages need protection
- More flexible

### **Global Middleware** (Alternative)
Create `middleware/auth.global.ts` to protect ALL routes:

```typescript
export default defineNuxtRouteMiddleware((to, from) => {
  const token = useCookie('auth_token')
  
  // Public routes
  const publicRoutes = ['/login', '/registration', '/about']
  
  if (!token.value && !publicRoutes.includes(to.path)) {
    return navigateTo('/login')
  }
  
  if (token.value && publicRoutes.includes(to.path)) {
    return navigateTo('/')
  }
})
```

---

## 🧪 Testing Your Setup

### Test 1: Access Protected Page Without Login
1. Clear cookies (DevTools → Application → Cookies → Delete `auth_token`)
2. Visit `http://localhost:3000/`
3. **Expected:** Redirected to `/login` ✅

### Test 2: Login and Access Home
1. Go to `/login`
2. Submit login form
3. **Expected:** Redirected to `/` ✅

### Test 3: Visit Login While Logged In
1. After logging in, manually visit `/login`
2. **Expected:** Redirected to `/` ✅

### Test 4: Logout
1. Click logout button
2. **Expected:** Redirected to `/login`
3. Try to visit `/` → Redirected back to `/login` ✅

---

## 🚀 Quick Reference

| Page Type | Middleware | Behavior |
|-----------|-----------|----------|
| **Protected** | `middleware: 'auth'` | Requires token, redirects to `/login` if none |
| **Public Auth** | `middleware: 'guest'` | Redirects to `/` if token exists |
| **Fully Public** | *(none)* | Accessible to everyone |

---

## 📝 Summary

✅ **Created:**
- `middleware/auth.ts` - Protects routes (requires login)
- `middleware/guest.ts` - Redirects logged-in users

✅ **Updated:**
- `pages/login.vue` - Uses `guest` middleware
- `pages/registration.vue` - Uses `guest` middleware
- `pages/index.vue` - Uses `auth` middleware

✅ **How to protect more pages:**
Just add `middleware: 'auth'` to any page that needs protection!

```vue
<!-- pages/trips/index.vue -->
<script setup>
definePageMeta({
  middleware: 'auth' // ← That's it!
})
</script>
```

Your authentication system is now complete! 🎉
