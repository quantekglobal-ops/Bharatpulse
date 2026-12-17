import { USE_MOCK_CORE } from '@/constants/app'
import type { RecordStatus } from '@/interfaces/common'
import type { City, CityInput } from '@/interfaces/location'
import { ApiError, apiGetAll, apiPatch, apiPost, apiPut, toApiStatus, toRecordStatus } from './apiClient'
import type { ApiStatus } from './apiClient'
import { createMockCollection } from './mock/mockCollection'
import { seedCities } from './mock/seedLocations'

const ENDPOINT = '/cities'

/** A city as the REST API gives it. */
interface ApiCity {
  id: number
  state_id: number
  state_name: string
  name: string
  slug: string
  status: ApiStatus
  created_at: string
  updated_at: string
}

/** The database keeps no latitude or longitude yet. */
const fromApi = (city: ApiCity): City => ({
  id: String(city.id),
  stateId: String(city.state_id),
  name: city.name,
  slug: city.slug,
  latitude: null,
  longitude: null,
  status: toRecordStatus(city.status),
  createdAt: city.created_at,
  updatedAt: city.updated_at,
})

const toApi = ({ stateId, name, slug, status }: CityInput) => ({
  state_id: Number(stateId),
  name,
  slug,
  status: toApiStatus(status),
})

const mock = createMockCollection<City>('bharatpulse_admin_cities', seedCities)

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()

/** Names are unique within a state, slugs everywhere. The API checks this too; the sample data needs it here. */
function assertUnique(input: CityInput, exceptId?: string) {
  const others = mock.all().filter(({ id }) => id !== exceptId)
  if (others.some(({ stateId, name }) => stateId === input.stateId && same(name, input.name))) {
    throw new ApiError(`This state already has a city named "${input.name}".`, 409)
  }
  if (others.some(({ slug }) => same(slug, input.slug))) {
    throw new ApiError(`The slug "${input.slug}" is already used by another city.`, 409)
  }
}

const clean = (input: CityInput): CityInput => ({ ...input, name: input.name.trim(), slug: input.slug.trim() })

export async function listCities(signal?: AbortSignal): Promise<City[]> {
  if (USE_MOCK_CORE) return mock.list()
  return (await apiGetAll<ApiCity>(ENDPOINT, undefined, signal)).map(fromApi)
}

export async function createCity(input: CityInput): Promise<City> {
  const body = clean(input)
  if (USE_MOCK_CORE) {
    assertUnique(body)
    const now = new Date().toISOString()
    return mock.insert({ ...body, latitude: null, longitude: null, id: crypto.randomUUID(), createdAt: now, updatedAt: now })
  }
  return fromApi(await apiPost<ApiCity>(ENDPOINT, toApi(body)))
}

/** Saves the form's fields. The city's latitude and longitude stay as they are. */
export async function updateCity(id: string, input: CityInput): Promise<City> {
  const body = clean(input)
  if (USE_MOCK_CORE) {
    assertUnique(body, id)
    return mock.update(id, body)
  }
  return fromApi(await apiPut<ApiCity>(`${ENDPOINT}/${id}`, toApi(body)))
}

export async function setCityStatus(id: string, status: RecordStatus): Promise<City> {
  if (USE_MOCK_CORE) return mock.update(id, { status })
  return fromApi(await apiPatch<ApiCity>(`${ENDPOINT}/${id}/status`, { status: toApiStatus(status) }))
}
