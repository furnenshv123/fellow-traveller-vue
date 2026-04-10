import { defineStore } from 'pinia'
import { useRidesDriver } from '~/composables/useRidesDriver'
import type { Ride, RideCreate, RideRequest } from '~/types/rides'

export const useMyRideDriverStore = defineStore('myRideDriverStore', {
  state: () => ({
    rides: [] as Ride[],
    selectedRideRequests: [] as RideRequest[],
    error: null as string | null,
  }),
  actions: {
    async createRide(rideData: RideCreate) {
      const loadingStore = useIsLoadingStoreDriver()
      const ridesApi = useRidesDriver()
      try {
        loadingStore.startLoading()

        const { data, error } = await ridesApi.createRide(rideData)
        if (error) {
          throw error
        }
        if (data) {
          this.rides.push(data)
        }
      } catch (error) {
        console.error('create ride error:', error)
      } finally {
        loadingStore.stopLoading()
      }
    },

    async fetchMyRides() {
      const loadingStore = useIsLoadingStoreDriver()
      const ridesApi = useRidesDriver()
      try {
        loadingStore.startLoading()

        const { data, error } = await ridesApi.fetchMyRides()
        if (error) {
          throw error
        }
        if (data) {
          this.rides = data
        }
      } catch (error) {
        console.error('fetch rides error:', error)
      } finally {
        loadingStore.stopLoading()
      }
    },

    /**
     * Get ride requests for a specific ride
     */
    async getRideRequests(rideId: number) {
      const loadingStore = useIsLoadingStoreDriver()
      const ridesApi = useRidesDriver()
      this.error = null
      
      loadingStore.startLoading()
      try {
        const { data, error } = await ridesApi.getRideRequests(rideId)
        
        if (error) {
          throw error
        }
        
        if (data) {
          this.selectedRideRequests = data
        }
      } catch (error: any) {
        console.error('Get ride requests error:', error)
        this.error = error.data?.message || error.message || 'Не удалось загрузить заявки'
      } finally {
        loadingStore.stopLoading()
      }
    },


    async acceptRideRequest(requestId: number) {
      const loadingStore = useIsLoadingStoreDriver()
      const ridesApi = useRidesDriver()
      this.error = null
      
      loadingStore.startLoading()
      try {
        const { data, error } = await ridesApi.acceptRideRequest(requestId)
        
        if (error) {
          throw error
        }
        
        const request = this.selectedRideRequests.find(r => r.id === requestId)
        if (request) {
          request.status = 'accepted'
        }
        
        return { success: true }
      } catch (error: any) {
        console.error('Accept request error:', error)
        this.error = error.data?.message || error.message || 'Не удалось принять заявку'
        return { success: false, error: this.error }
      } finally {
        loadingStore.stopLoading()
      }
    },


    async rejectRideRequest(requestId: number) {
      const loadingStore = useIsLoadingStoreDriver()
      const ridesApi = useRidesDriver()
      this.error = null
      
      loadingStore.startLoading()
      try {
        const { data, error } = await ridesApi.rejectRideRequest(requestId)
        
        if (error) {
          throw error
        }
        
        const request = this.selectedRideRequests.find(r => r.id === requestId)
        if (request) {
          request.status = 'rejected'
        }
        
        return { success: true }
      } catch (error: any) {
        console.error('Reject request error:', error)
        this.error = error.data?.message || error.message || 'Не удалось отклонить заявку'
        return { success: false, error: this.error }
      } finally {
        loadingStore.stopLoading()
      }
    }
  }
})

export const useIsLoadingStoreDriver = defineStore("isLoadingDriver", {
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
function formatDateToYYYYMMDD(date: Date): string {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0'); 
  const day = date.getDate().toString().padStart(2, '0');

  return `${year}-${month}-${day}`;
}