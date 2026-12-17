import type { RecordStatus } from './common'

export interface State {
  id: string
  name: string
  /** Part of the app's addresses, e.g. "telangana". */
  slug: string
  status: RecordStatus
  /** ISO times. */
  createdAt: string
  updatedAt: string
}

/** What the Add and Edit forms send. */
export type StateInput = Pick<State, 'name' | 'slug' | 'status'>

export interface City {
  id: string
  /** The state it is in. */
  stateId: string
  name: string
  slug: string
  /**
   * Where it is, so the app can find the nearest city to the user. Null when not known.
   * Not in the City form: editing a city keeps these, and new cities have none.
   */
  latitude: number | null
  longitude: number | null
  status: RecordStatus
  /** ISO times. */
  createdAt: string
  updatedAt: string
}

/** What the Add and Edit forms send. */
export type CityInput = Pick<City, 'stateId' | 'name' | 'slug' | 'status'>
