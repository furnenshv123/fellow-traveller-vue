import type { DriverProfile } from "~/types/driver"
import type { Ride, RideRequestCreate, RideRequestResponse, BookedRide } from "~/types/rides"

export const useRidesPassenger = () => {
  const api = useApi()
  
  const searchRides = async(fromPointId: number, toPointId:number , date:string) =>{
    return await api.get<Ride[]>(`/rides/search?from_point_id=${fromPointId}&to_point_id=${toPointId}&date=${date}`)
  }
  const createRideRequest = async(rideCreate: RideRequestCreate)=>{
    return await api.post<RideRequestResponse>('/ride-requests/' ,rideCreate)
  }
  const getRideById = async (rideId: number) => {
    return await api.get<Ride>(`/rides/${rideId}`)
  }
  const getDriverProfileById = async (driverId: number) => {
    return await api.get<DriverProfile>(`/driver/profile/${driverId}`)
  }
  

  const getMyBookedRides = async () => {
    return await api.get<BookedRide[]>('/ride-requests/my-requests')
  }
  

  const cancelRideRequest = async (requestId: number) => {
    return await api.delete(`/ride-requests/${requestId}`)
  }
  
  return {
    searchRides,
    createRideRequest,
    getRideById,
    getDriverProfileById,
    getMyBookedRides,
    cancelRideRequest
  }
}

