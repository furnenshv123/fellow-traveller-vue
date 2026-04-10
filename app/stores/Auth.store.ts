import { defineStore } from "pinia";
import type { User, LoginRequest, RegisterRequest } from "~/types/api";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as User | null,
  }),
  getters: {
    isAuthenticated(state) {
      return !!state.user;
    },
    isDriver(state) {
      return state.user?.current_role === "driver";
    },
    isPassenger(state) {
      return state.user?.current_role === "passenger";
    }
  },
  actions: {

    async login(credentials: LoginRequest) {
      const loadingStore = useIsLoadingStoreAuth()
      const authApi = useAuthApi()
      
      loadingStore.startLoading()
      
      try {
        const { data, error } = await authApi.login(credentials)
        
        if (error) {
          throw error
        }
        
        if (data && data.user) {
          this.user = data.user
          return { success: true, user: data.user }
        }
        
        return { success: false, error: 'No data received' }
      } catch (error: any) {
        console.error('Login error:', error)
        return { 
          success: false, 
          error: error.data?.message || error.message || 'Login failed' 
        }
      } finally {
        loadingStore.stopLoading()
      }
    },


    async register(userData: RegisterRequest) {
      const loadingStore = useIsLoadingStoreAuth()
      const authApi = useAuthApi()
      
      loadingStore.startLoading()
      
      try {
        const { data, error } = await authApi.register(userData)
        
        if (error) {
          throw error
        }
        
        if (data && data.user) {
          this.user = data.user
          return { success: true, user: data.user }
        }
        
        return { success: false, error: 'No data received' }
      } catch (error: any) {
        console.error('Register error:', error)
        return { 
          success: false, 
          error: error.data?.message || error.message || 'Registration failed' 
        }
      } finally {
        loadingStore.stopLoading()
      }
    },


    async logout() {
      const authApi = useAuthApi()
      const router = useRouter()
      
      try {
        await authApi.logout()
      } catch (error) {
        console.error('Logout error:', error)
      } finally {
        this.clear()
        router.push('/login')
      }
    },

 
    async fetchUser() {
      const authApi = useAuthApi()
      
      try {
        const { data, error } = await authApi.getCurrentUser()
        
        if (error) {
          throw error
        }
        
        if (data) {
          this.user = data
        }
      } catch (error) {
        console.error('Fetch user error:', error)
        this.clear()
      }
    },

    clear() {
      this.$patch({
        user: null,
      })
    },


    setUser(user: User) {
      this.$patch({
        user
      })
    },


    async switchRole() {
      if (!this.user) return
      
      const authApi = useAuthApi()
      const newRole = this.user.current_role === 'driver' ? 'passenger' : 'driver'
      
      try {
        const { data, error } = await authApi.switchRole(newRole)
        
        if (error) {
          throw error
        }
        
        if (data) {
          this.user = data
        }
      } catch (error) {
        console.error('Switch role error:', error)
      }
    }
  },
})

export const useIsLoadingStoreAuth = defineStore("isLoadingAuth", {
  state: () => ({
    isLoading: false,
  }),
  actions: {
    startLoading() {
      this.$patch({
        isLoading: true
      })
    },
    stopLoading() {
      this.$patch({
        isLoading: false
      })
    },
  },
});