import { defineStore } from 'pinia'
import type { PassengerProfile, PassengerProfileUpdate, DriverProfileUpdate } from '~/types/api'
import type { DriverProfile } from '~/types/driver'

export const useProfileStore = defineStore('profile', {
  state: () => ({
    passengerProfile: null as PassengerProfile | null,
    driverProfile: null as DriverProfile | null,
    error: null as string | null,
  }),
  getters: {
    hasPassengerProfile(state) {
      return !!state.passengerProfile
    },
    hasDriverProfile(state) {
      return !!state.driverProfile
    },
  },
  actions: {

    async getPassengerProfile() {
      const loadingStore = useIsLoadingStoreProfile()
      const profileApi = useProfileApi()
      this.error = null

      loadingStore.startLoading()
      try {
        const { data, error } = await profileApi.getPassengerProfile()

        if (error) {
          throw error
        }

        if (data) {
          this.passengerProfile = data
        }
      } catch (error: any) {
        console.error('Get passenger profile error:', error)
        this.error = error.data?.message || error.message || 'Не удалось загрузить профиль'
      } finally {
        loadingStore.stopLoading()
      }
    },

    async savePassengerProfile(profileData: PassengerProfileUpdate) {
      const loadingStore = useIsLoadingStoreProfile()
      const profileApi = useProfileApi()
      this.error = null

      loadingStore.startLoading()
      try {
        let result
        if (this.passengerProfile) {
          result = await profileApi.updatePassengerProfile(profileData)
        } else {
          result = await profileApi.createPassengerProfile(profileData)
        }

        const { data, error } = result

        if (error) {
          throw error
        }

        if (data) {
          this.passengerProfile = data
          return { success: true, data }
        }

        return { success: false, error: 'No data received' }
      } catch (error: any) {
        console.error('Save passenger profile error:', error)
        this.error = error.data?.message || error.message || 'Не удалось сохранить профиль'
        return { success: false, error: this.error }
      } finally {
        loadingStore.stopLoading()
      }
    },

    async getDriverProfile() {
      const loadingStore = useIsLoadingStoreProfile()
      const profileApi = useProfileApi()
      this.error = null

      loadingStore.startLoading()
      try {
        const { data, error } = await profileApi.getDriverProfile()

        if (error) {
          throw error
        }

        if (data) {
          this.driverProfile = data
        }
      } catch (error: any) {
        console.error('Get driver profile error:', error)
        this.error = error.data?.message || error.message || 'Не удалось загрузить профиль'
      } finally {
        loadingStore.stopLoading()
      }
    },

    async saveDriverProfile(profileData: DriverProfileUpdate) {
      const loadingStore = useIsLoadingStoreProfile()
      const profileApi = useProfileApi()
      this.error = null

      loadingStore.startLoading()
      try {
        let result
        if (this.driverProfile) {
          result = await profileApi.updateDriverProfile(profileData)
        } else {
          result = await profileApi.createDriverProfile(profileData)
        }

        const { data, error } = result

        if (error) {
          throw error
        }

        if (data) {
          this.driverProfile = data
          return { success: true, data }
        }

        return { success: false, error: 'No data received' }
      } catch (error: any) {
        console.error('Save driver profile error:', error)
        this.error = error.data?.message || error.message || 'Не удалось сохранить профиль'
        return { success: false, error: this.error }
      } finally {
        loadingStore.stopLoading()
      }
    },


    clear() {
      this.$patch({
        passengerProfile: null,
        driverProfile: null,
        error: null,
      })
    },
  },
})

export const useIsLoadingStoreProfile = defineStore("isLoadingProfile", {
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
})
