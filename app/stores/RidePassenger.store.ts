import { get } from '@vueuse/core'
import { defineStore } from 'pinia'
import type { DriverProfile } from '~/types/driver'
import type { Point } from '~/types/points'
import type { Ride, RideRequestCreate, BookedRide } from '~/types/rides'

export const useMyRidePassengerStore = defineStore('myRidePassengerStore',
  {
    state: () => ({
    from_point: null as Point | null,
    to_point: null as Point | null,
    date: null as Date | null,
    rides: [] as Ride[],
    selectedRide: null as Ride | null,
    driverProfile: null as DriverProfile | null,
    bookedRides: [] as BookedRide[],
    error: null as string | null
  }),
    actions: {
      async getRideById(rideId: number) {
        const loadingStore = useIsLoadingStorePassenger()
        const ridesApi = useRidesPassenger()
        this.error = null 
        loadingStore.startLoading()
        try {
          const { data, error } = await ridesApi.getRideById(rideId)
          if (error) {
            throw error
          }
          if (data) {
            this.selectedRide = data
          }
        } catch (error: any) {
          console.error('fetch ride error:', error)
          this.error = error.data?.message || error.message || 'Не удалось загрузить поездку'
          this.selectedRide = null
        } finally {
          loadingStore.stopLoading()
        }
      },
      async getDriverProfileById(driverId: number) {
        const loadingStore = useIsLoadingStorePassenger()
        const ridesApi = useRidesPassenger()
        loadingStore.startLoading()
        try {
          const { data, error } = await ridesApi.getDriverProfileById(driverId)
          if (error) {
            throw error
          }
          if (data) {
            this.driverProfile = data
          }
        } catch (error) {
          console.error('fetch points error:', error)
        } finally {
          loadingStore.stopLoading()
        }
      },
      async createRequest(rideCreate: RideRequestCreate) {
        const loadingStore = useIsLoadingStorePassenger()
        const ridesApi = useRidesPassenger()
        this.error = null
        loadingStore.startLoading()
        try {
          const { data, error } = await ridesApi.createRideRequest(rideCreate)
          if (error) {
            throw error
          }
          if (data) {
            return { success: true, data }
          }
          return { success: false, error: 'No data received' }
        } catch (error: any) {
          console.error('create request error:', error)
          this.error = error.data?.message || error.message || 'Не удалось создать запрос'
          return { 
            success: false, 
            error: this.error 
          }
        } finally {
          loadingStore.stopLoading()
        }
      },
      async searchRides(from_point_id: number | null, to_point_id: number | null, date: Date | null) {
        const loadingStore = useIsLoadingStorePassenger()
        const ridesApi = useRidesPassenger()
        loadingStore.startLoading()
        try {
          const { data, error } = await ridesApi.searchRides(from_point_id!, to_point_id!, formatDateToYYYYMMDD(date!))
          if (error) {
            throw error
          }
          if (data) {
            this.rides = data
          }
        } catch (error) {
          console.error('fetch points error:', error)
        } finally {
          loadingStore.stopLoading()
        }
      },
      
      /**
       * Get passenger's booked rides
       */
      async getMyBookedRides() {
        const loadingStore = useIsLoadingStorePassenger()
        const ridesApi = useRidesPassenger()
        this.error = null
        
        loadingStore.startLoading()
        try {
          const { data, error } = await ridesApi.getMyBookedRides()
          
          if (error) {
            throw error
          }
          
          if (data) {
            this.bookedRides = data
          }
        } catch (error: any) {
          console.error('Get booked rides error:', error)
          this.error = error.data?.message || error.message || 'Не удалось загрузить поездки'
        } finally {
          loadingStore.stopLoading()
        }
      },
      
      /**
       * Cancel a ride request
       */
      async cancelRideRequest(requestId: number) {
        const loadingStore = useIsLoadingStorePassenger()
        const ridesApi = useRidesPassenger()
        this.error = null
        
        loadingStore.startLoading()
        try {
          const { data, error } = await ridesApi.cancelRideRequest(requestId)
          
          if (error) {
            throw error
          }
          
          // Remove canceled ride from the list
          this.bookedRides = this.bookedRides.filter(ride => ride.id !== requestId)
          
          return { success: true }
        } catch (error: any) {
          console.error('Cancel ride error:', error)
          this.error = error.data?.message || error.message || 'Не удалось отменить поездку'
          return { success: false, error: this.error }
        } finally {
          loadingStore.stopLoading()
        }
      },
      clear() {
        this.$patch({
          rides: [],
          from_point: null,
          to_point: null,
          date: null
        })
      },
      setFromPoint(point: Point | null) {
        this.$patch({
          from_point: point
        })
      },
      setToPoint(point: Point | null) {
        this.$patch({
          to_point: point
        })
      },
      setDate(date: Date | null) {
        this.$patch({
          date
        })
      }
    }
  })

export const useIsLoadingStorePassenger = defineStore("isLoadingPassenger", {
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
  const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Months are 0-indexed
  const day = date.getDate().toString().padStart(2, '0');

  return `${year}-${month}-${day}`;
}