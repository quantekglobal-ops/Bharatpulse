import { useQuery } from '@tanstack/react-query'
import type { City } from '@/interfaces/rates'
import { getCurrentWeather } from '@/services/weatherService'

const REFRESH_MS = 30 * 60_000

/** Weather in a city, refreshed every half hour. Cities without a position have none. */
export function useCurrentWeather(city: City) {
  const { latitude, longitude } = city
  return useQuery({
    queryKey: ['weather', city.id],
    queryFn: ({ signal }) => getCurrentWeather(latitude!, longitude!, signal),
    enabled: latitude !== undefined && longitude !== undefined,
    staleTime: REFRESH_MS,
    refetchInterval: REFRESH_MS,
  })
}
