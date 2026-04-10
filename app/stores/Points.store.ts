import { defineStore } from 'pinia'
import type { Point } from '~/types/points'

export const useMyPointsStore = defineStore("points", {
  state: () => ({
    points: [] as Point[],
    fromPoint: null as Point | null,
    toPoint: null as Point | null,

  }),
  actions: {
    async fetchPoints() {
      const loadingStore = useIsLoadingStorePoints()
      const pointsApi = usePointsApi()

      loadingStore.startLoading()
      try {
        const { data, error } = await pointsApi.fetchPoints()
        if (error) {
          throw error
        }
        if (data) {
          this.points = data
        }
      } catch (error) {
        console.error('fetch points error:', error)
        this.clear()
      } finally {
        loadingStore.stopLoading()
      }
    },
    async searchPoints(query: string) {
      const loadingStore = useIsLoadingStorePoints()
      const pointsApi = usePointsApi()

      loadingStore.startLoading()
      try {
        const { data, error } = await pointsApi.searchPoints(query)
        if (error) {
          throw error
        }
        if (data) {
          this.points = data
        }
      } catch (error) {
        console.error('search points error:', error)
        this.clear()
      } finally {
        loadingStore.stopLoading()
      }
    },
    setFromPoint(point: Point|null){
      this.fromPoint = point
    },
    setToPoint(point: Point|null){
      this.toPoint = point
    },
    clear() {
      this.$patch({
        points: [],
      })
    },
  }
})


export const useIsLoadingStorePoints = defineStore("isLoadingPoints", {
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