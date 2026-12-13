import type { State } from '@/interfaces/rates'
import { getAppData } from '@/services/appDataService'

const appData = getAppData()

/** States with at least one city. */
export const states: State[] = appData.states
  .map((state) => ({ ...state, cities: appData.cities.filter(({ stateId }) => stateId === state.id) }))
  .filter(({ cities }) => cities.length > 0)

export const findState = (stateId: string | null | undefined) =>
  states.find((state) => state.id === stateId)

export function findCity(cityId: string | null | undefined) {
  for (const state of states) {
    const city = state.cities.find(({ id }) => id === cityId)
    if (city) return { state, city }
  }
}
