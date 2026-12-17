import { USE_MOCK_CORE } from '@/constants/app'
import type { RecordStatus } from '@/interfaces/common'
import type { State, StateInput } from '@/interfaces/location'
import { ApiError, apiGetAll, apiPatch, apiPost, apiPut, toApiStatus, toRecordStatus } from './apiClient'
import type { ApiStatus } from './apiClient'
import { createMockCollection } from './mock/mockCollection'
import { seedStates } from './mock/seedLocations'

const ENDPOINT = '/states'

/** A state as the REST API gives it. */
interface ApiState {
  id: number
  name: string
  slug: string
  status: ApiStatus
  created_at: string
  updated_at: string
}

const fromApi = (state: ApiState): State => ({
  id: String(state.id),
  name: state.name,
  slug: state.slug,
  status: toRecordStatus(state.status),
  createdAt: state.created_at,
  updatedAt: state.updated_at,
})

const toApi = ({ name, slug, status }: StateInput) => ({ name, slug, status: toApiStatus(status) })

const mock = createMockCollection<State>('bharatpulse_admin_states', seedStates)

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()

/** The API checks this too; the sample data needs it here. */
function assertUnique(input: StateInput, exceptId?: string) {
  const others = mock.all().filter(({ id }) => id !== exceptId)
  if (others.some(({ name }) => same(name, input.name))) {
    throw new ApiError(`A state named "${input.name}" already exists.`, 409)
  }
  if (others.some(({ slug }) => same(slug, input.slug))) {
    throw new ApiError(`The slug "${input.slug}" is already used by another state.`, 409)
  }
}

const clean = (input: StateInput): StateInput => ({ ...input, name: input.name.trim(), slug: input.slug.trim() })

export async function listStates(signal?: AbortSignal): Promise<State[]> {
  if (USE_MOCK_CORE) return mock.list()
  return (await apiGetAll<ApiState>(ENDPOINT, undefined, signal)).map(fromApi)
}

export async function createState(input: StateInput): Promise<State> {
  const body = clean(input)
  if (USE_MOCK_CORE) {
    assertUnique(body)
    const now = new Date().toISOString()
    return mock.insert({ ...body, id: crypto.randomUUID(), createdAt: now, updatedAt: now })
  }
  return fromApi(await apiPost<ApiState>(ENDPOINT, toApi(body)))
}

export async function updateState(id: string, input: StateInput): Promise<State> {
  const body = clean(input)
  if (USE_MOCK_CORE) {
    assertUnique(body, id)
    return mock.update(id, body)
  }
  return fromApi(await apiPut<ApiState>(`${ENDPOINT}/${id}`, toApi(body)))
}

export async function setStateStatus(id: string, status: RecordStatus): Promise<State> {
  if (USE_MOCK_CORE) return mock.update(id, { status })
  return fromApi(await apiPatch<ApiState>(`${ENDPOINT}/${id}/status`, { status: toApiStatus(status) }))
}
