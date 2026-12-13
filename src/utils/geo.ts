import { states } from '@/constants/locations'

const EARTH_RADIUS_KM = 6371
/** Beyond this, the nearest listed city says little about local prices. */
const MAX_DISTANCE_KM = 200

const toRadians = (degrees: number) => (degrees * Math.PI) / 180

function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const a =
    Math.sin(toRadians(lat2 - lat1) / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(toRadians(lng2 - lng1) / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a))
}

/** Id of the listed city closest to a position, or undefined if none is near. */
export function nearestCityId(latitude: number, longitude: number): string | undefined {
  let nearestId: string | undefined
  let nearest = MAX_DISTANCE_KM
  for (const city of states.flatMap(({ cities }) => cities)) {
    if (city.latitude === undefined || city.longitude === undefined) continue
    const distance = distanceKm(latitude, longitude, city.latitude, city.longitude)
    if (distance < nearest) {
      nearest = distance
      nearestId = city.id
    }
  }
  return nearestId
}
