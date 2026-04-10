import type { Point } from "./points";

export interface Ride {
    id: number;
    driver_profile_id: number;
    from_point_id: number;
    to_point_id: number;
    time: string;
    date: Date;
    available_places: number;
    price: number;
    created_at: Date;
    from_point: Point;
    to_point: Point;
    driver_name: string;
    driver_photo: string;
    driver_rating: number;
    distance_km: string
}

export interface RideRequestResponse {
    id: number;
    driver_ride_id: number;
    passenger_profile_id: number;
    status: string;
}
export interface RideRequestCreate {
    ride_id: number
    seats_requested: number
}

export interface RideRequest {
    id: number
    driver_ride_id: number
    passenger_profile_id: number
    passenger_name: string
    passenger_photo: string
    passenger_phone: string
    seats_requested: number
    status: 'pending' | 'accepted' | 'rejected'
    created_at: string
}

export interface BookedRide {
    id: number
    ride_id: number
    from_point: Point
    to_point: Point
    driver_name: string
    driver_photo: string
    date: string
    time: string
    seats_booked: number
    price: number
    status: 'pending' | 'accepted' | 'rejected'
    distance_km: string
}

export interface RideCreate {
    from_point_id: number;
    to_point_id: number;
    time: string;
    date: string;
    available_places: number;
    price: number;
}