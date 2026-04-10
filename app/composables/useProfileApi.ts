import type { PassengerProfile, PassengerProfileUpdate, DriverProfileUpdate } from '~/types/api'
import type { DriverProfile } from '~/types/driver'


export const useProfileApi = () => {
  const api = useApi()


  const getPassengerProfile = async () => {
    return await api.get<PassengerProfile>('/passenger/profile')
  }


  const createPassengerProfile = async (profileData: PassengerProfileUpdate) => {
    return await api.post<PassengerProfile>('/passenger-profile', profileData)
  }


  const updatePassengerProfile = async (profileData: PassengerProfileUpdate) => {
    return await api.put<PassengerProfile>('/profile/passenger', profileData)
  }


  const getDriverProfile = async () => {
    return await api.get<DriverProfile>('/driver/profile')
  }


  const createDriverProfile = async (profileData: DriverProfileUpdate) => {
    return await api.post<DriverProfile>('/driver-profile', profileData)
  }

  const updateDriverProfile = async (profileData: DriverProfileUpdate) => {
    return await api.put<DriverProfile>('/driver-profile/me', profileData)
  }

  return {
    getPassengerProfile,
    createPassengerProfile,
    updatePassengerProfile,
    getDriverProfile,
    createDriverProfile,
    updateDriverProfile,
  }
}
