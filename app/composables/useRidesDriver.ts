import type { Ride, RideCreate, RideRequest } from "~/types/rides"

export const useRidesDriver = () => {
  const api = useApi()
    
  const fetchMyRides = async() =>{
    return await api.get<Ride[]>(`/rides/my-rides`)
  }
  
  const createRide = async (rideData: RideCreate) => {
    return await api.post<Ride>(`/rides/`, rideData)
  }
  
 
  const getRideRequests = async (rideId: number ) => {
    return await api.get<RideRequest[]>(`/ride-requests/ride/${rideId}?status=pending`)
  }
  
  
  const acceptRideRequest = async (requestId: number) => {
    return await api.put(`/ride-requests/${requestId}/accept`)
  }
  
  
  const rejectRideRequest = async (requestId: number) => {
    return await api.put(`/ride-requests/${requestId}/reject`)
  }
  
  return {
    fetchMyRides,
    createRide,
    getRideRequests,
    acceptRideRequest,
    rejectRideRequest
  }
}

