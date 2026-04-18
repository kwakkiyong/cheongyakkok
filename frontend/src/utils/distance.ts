import { haversineDistanceKm } from '../lib/haversine'

/** 두 좌표 간 거리(km), Haversine */
export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  return haversineDistanceKm(
    { lat: lat1, lng: lng1 },
    { lat: lat2, lng: lng2 },
  )
}
