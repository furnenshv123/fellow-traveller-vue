export interface ApiResponse<T = any> {
  data: T
  success: boolean
  message?: string
}

export interface ApiError {
  statusCode: number
  message: string
  errors?: Record<string, string[]>
}

export interface LoginRequest {
  email: string
  password: string
  role: string
}

export interface RegisterRequest {
  email: string
  password: string
  role: 'driver' | 'passenger'
}

export interface AuthResponse {
  access_token: string
  token_type: string
  user_id: number
  email: string
  current_role: 'driver' | 'passenger'
  has_driver_profile: boolean
  has_passenger_profile: boolean

}

export interface User {
  user_id: string
  email: string
  current_role: 'driver' | 'passenger'
  has_driver_profile: boolean
  has_passenger_profile: boolean
}

export interface PassengerProfile {
  id: number
  user_id: number
  full_name: string
  phone: string
  photo_url: string
  created_at?: string
}

export interface PassengerProfileUpdate {
  full_name?: string
  phone?: string
  photo_url?: string
}

export interface DriverProfileUpdate {
  full_name?: string
  phone?: string
  photo_url?: string
  car_model?: string
  car_color?: string
  car_license?: string
}

