import type { LoginRequest, RegisterRequest, AuthResponse, User } from '~/types/api'


export const useAuthApi = () => {
  const api = useApi()
  const token = useCookie('auth_token', {
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
    sameSite: 'lax',
    secure: false,
  })

  const login = async (credentials: LoginRequest) => {
    const { data, error } = await api.post<AuthResponse>('/auth/login', credentials)
    
    console.log('Login response:', data) 
    
    if (data && data.access_token) {
      token.value = data.access_token
      console.log('Token saved to cookie:', token.value) 
      
      const user: User = {
        user_id: String(data.user_id),
        email: data.email,
        current_role: data.current_role,
        has_driver_profile: data.has_driver_profile,
        has_passenger_profile: data.has_passenger_profile
      }
      
      return { data: { ...data, user }, error }
    } else {
      console.error('No token in response:', data) 
    }
    
    return { data: null, error }
  }


  const register = async (userData: RegisterRequest) => {
    const { data, error } = await api.post<AuthResponse>('/auth/register', userData)
    
    if (data && data.access_token) {
      token.value = data.access_token
      
      const user: User = {
          user_id: String(data.user_id),
          email: data.email,
          current_role: data.current_role,
          has_driver_profile: data.has_driver_profile,
          has_passenger_profile: data.has_passenger_profile,
      }
      
      return { data: { ...data, user }, error }
    }
    
    return { data: null, error }
  }


  const logout = async () => {
    const { data, error } = await api.post('/auth/logout')
    
    token.value = null
    
    return { data, error }
  }

  const getCurrentUser = async () => {
    return await api.get<User>('/auth/me')
  }


  const refreshToken = async () => {
    const { data, error } = await api.post<{ token: string }>('/auth/refresh')
    
    if (data && data.token) {
      token.value = data.token
    }
    
    return { data, error }
  }

  
  const switchRole = async (new_role: 'driver' | 'passenger') => {
    const { data, error } = await api.post<User>('/auth/change-role', { new_role })
    return { data, error }
  }

  return {
    login,
    register,
    logout,
    getCurrentUser,
    refreshToken,
    switchRole,
  }
}
