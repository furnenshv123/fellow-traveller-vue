# API Structure Documentation

## 📁 Project Structure

```
app/
├── types/
│   └── api.ts                 # TypeScript interfaces for API requests/responses
├── composables/
│   ├── useApi.ts              # Base API client with HTTP methods
│   ├── useAuthApi.ts          # Authentication API endpoints
│   └── useTripsApi.ts         # Example: Trips resource API endpoints
├── stores/
│   └── Auth.store.ts          # Pinia store with API integration
└── pages/
    └── login.vue              # Example: Login page using the API
```

---

## 🔧 How It Works

### 1. **Base API Client** (`useApi.ts`)

The core API composable that handles all HTTP requests:

```typescript
const api = useApi()

// Available methods:
await api.get('/endpoint')           // GET request
await api.post('/endpoint', data)    // POST request
await api.put('/endpoint', data)     // PUT request
await api.delete('/endpoint')        // DELETE request
await api.patch('/endpoint', data)   // PATCH request
```

**Features:**
- ✅ Automatic base URL (`http://localhost:8000/api` by default)
- ✅ Automatic JWT token injection from cookies
- ✅ TypeScript type safety
- ✅ Error handling
- ✅ Returns `{ data, error }` structure

---

### 2. **Type Definitions** (`types/api.ts`)

Define your API request/response types here:

```typescript
// Request types
export interface LoginRequest {
  email: string
  password: string
}

// Response types
export interface AuthResponse {
  user: User
  token: string
}

export interface User {
  id: string
  email: string
  name: string
  role: 'driver' | 'passenger'
}
```

---

### 3. **Resource-Specific APIs** (`useAuthApi.ts`, `useTripsApi.ts`)

Create composables for each API resource:

```typescript
// composables/useAuthApi.ts
export const useAuthApi = () => {
  const api = useApi()
  
  const login = async (credentials: LoginRequest) => {
    return await api.post<AuthResponse>('/auth/login', credentials)
  }
  
  return { login, register, logout, getCurrentUser }
}
```

**Pattern for other resources:**

```typescript
// composables/useTripsApi.ts
export const useTripsApi = () => {
  const api = useApi()
  
  const getTrips = async (filters?: {}) => {
    return await api.get<Trip[]>('/trips', filters)
  }
  
  const createTrip = async (data: TripData) => {
    return await api.post<Trip>('/trips', data)
  }
  
  return { getTrips, createTrip, updateTrip, deleteTrip }
}
```

---

### 4. **Pinia Store Integration** (`Auth.store.ts`)

Use API composables inside Pinia actions:

```typescript
export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as User | null,
  }),
  
  actions: {
    async login(credentials: LoginRequest) {
      const authApi = useAuthApi()
      const { data, error } = await authApi.login(credentials)
      
      if (data) {
        this.user = data.user
        return { success: true }
      }
      
      return { success: false, error }
    }
  }
})
```

---

### 5. **Using in Components** (`pages/login.vue`)

```vue
<script setup>
const email = ref('')
const password = ref('')
const authStore = useAuthStore()

const handleLogin = async () => {
  const result = await authStore.login({
    email: email.value,
    password: password.value
  })
  
  if (result.success) {
    // Redirect to dashboard
    navigateTo('/')
  } else {
    // Show error
    console.error(result.error)
  }
}
</script>

<template>
  <form @submit.prevent="handleLogin">
    <input v-model="email" type="email" />
    <input v-model="password" type="password" />
    <button type="submit">Login</button>
  </form>
</template>
```

---

## 📝 Usage Examples

### Example 1: Fetch Data (GET)

```typescript
<script setup>
const tripsApi = useTripsApi()
const trips = ref([])

onMounted(async () => {
  const { data, error } = await tripsApi.getTrips({
    from: 'Moscow',
    to: 'St. Petersburg'
  })
  
  if (data) {
    trips.value = data
  }
})
</script>
```

### Example 2: Create Data (POST)

```typescript
const createNewTrip = async () => {
  const tripsApi = useTripsApi()
  
  const { data, error } = await tripsApi.createTrip({
    from: 'Moscow',
    to: 'Kazan',
    date: '2025-11-15',
    availableSeats: 3,
    price: 1500
  })
  
  if (error) {
    alert('Failed to create trip')
  } else {
    alert('Trip created!')
  }
}
```

### Example 3: Update Data (PUT)

```typescript
const updateTrip = async (id: string) => {
  const tripsApi = useTripsApi()
  
  const { data, error } = await tripsApi.updateTrip(id, {
    price: 2000,
    availableSeats: 2
  })
}
```

### Example 4: Delete Data (DELETE)

```typescript
const deleteTrip = async (id: string) => {
  const tripsApi = useTripsApi()
  
  const { data, error } = await tripsApi.deleteTrip(id)
  
  if (!error) {
    console.log('Trip deleted')
  }
}
```

---

## 🔐 Authentication Flow

1. **User submits login form** → `login.vue`
2. **Store action called** → `authStore.login(credentials)`
3. **API composable called** → `useAuthApi().login(credentials)`
4. **HTTP request made** → `useApi().post('/auth/login', credentials)`
5. **Token saved to cookie** → `auth_token` cookie
6. **User data saved to store** → `authStore.user = data.user`
7. **Redirect to homepage** → `router.push('/')`

### Automatic Token Usage

After login, all subsequent API calls automatically include the token:

```typescript
// Token is automatically added to headers
const { data } = await api.get('/protected-endpoint')
// Request includes: Authorization: Bearer <token>
```

---

## ⚙️ Configuration

### Set API Base URL

In `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      apiBase: 'https://api.yourapp.com/v1'
    }
  }
})
```

---

## 🎯 Best Practices

### 1. **Always use TypeScript types**
```typescript
// ✅ Good
const { data } = await api.get<User[]>('/users')

// ❌ Bad
const { data } = await api.get('/users')
```

### 2. **Handle errors properly**
```typescript
const { data, error } = await api.post('/trips', tripData)

if (error) {
  console.error('API Error:', error)
  showNotification('Failed to create trip')
  return
}

// Process data
trips.value = data
```

### 3. **Use loading states**
```typescript
const isLoading = ref(false)

const fetchData = async () => {
  isLoading.value = true
  try {
    const { data } = await api.get('/trips')
    trips.value = data
  } finally {
    isLoading.value = false
  }
}
```

### 4. **Create separate composables for each resource**
```
composables/
├── useAuthApi.ts     # Auth endpoints
├── useTripsApi.ts    # Trips endpoints
├── useUsersApi.ts    # Users endpoints
└── useBookingsApi.ts # Bookings endpoints
```

---

## 🚀 Quick Start Checklist

- [x] ✅ Base API client created (`useApi.ts`)
- [x] ✅ Type definitions added (`types/api.ts`)
- [x] ✅ Auth API composable created (`useAuthApi.ts`)
- [x] ✅ Auth store integrated with API (`Auth.store.ts`)
- [x] ✅ Login page updated to use API (`login.vue`)
- [x] ✅ Example resource API created (`useTripsApi.ts`)

### Next Steps:
1. Configure your backend API URL in `nuxt.config.ts`
2. Create additional resource APIs (users, bookings, etc.)
3. Add error notifications UI
4. Implement token refresh logic
5. Add request/response interceptors if needed

---

## 📚 Summary

**This structure gives you:**
- Type-safe API calls
- Automatic authentication
- Clean separation of concerns
- Reusable API methods
- Easy error handling
- Consistent patterns across your app

**To add a new API endpoint:**
1. Add types to `types/api.ts`
2. Create composable in `composables/use[Resource]Api.ts`
3. Use in components/stores with `const api = use[Resource]Api()`
