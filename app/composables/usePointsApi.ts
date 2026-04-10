import type { Point } from '~/types/points'


export const usePointsApi = () => {
  const api = useApi()
  const fetchPoints = async () => {
    return await api.get<Point[]>('/points')

  }
  const searchPoints = async (query: string) => {
    return await api.get<Point[]>(`/points/search?q=${query}`)
  }
  return { fetchPoints, searchPoints }
}
