import { findCity, findState, states } from '@/constants/locations'
import { useAppSelector } from '@/hooks/useStore'
import type { City, State } from '@/interfaces/rates'

interface CurrentPlace {
  state: State
  /** The chosen city, or the state's main city if none is chosen. */
  city: City
  /** undefined while all cities of the state are chosen. */
  chosenCity?: City
}

/** The chosen place. Pages read it here and pass it on to their components as props. */
export function useCurrentPlace(): CurrentPlace {
  const { stateId, cityId } = useAppSelector((state) => state.preferences)
  const place = findCity(cityId)
  if (place) return { ...place, chosenCity: place.city }
  const state = findState(stateId) ?? states[0]
  return { state, city: state.cities[0] }
}
