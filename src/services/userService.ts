import { USE_MOCK_CORE } from '@/constants/app'
import type { StatusFilter } from '@/hooks/useRecordFilters'
import type { RecordStatus } from '@/interfaces/common'
import { isUserRole } from '@/interfaces/user'
import type { User, UserInput, UserRole } from '@/interfaces/user'
import { ApiError, apiDelete, apiGetPage, apiPatch, apiPost, apiPut, toApiStatus, toRecordStatus } from './apiClient'
import type { ApiStatus, Page } from './apiClient'
import { createMockCollection } from './mock/mockCollection'
import { seedUsers } from './mock/seedUsers'

/** Admins only: the API answers 403 to anyone else. */
const ENDPOINT = '/users'

const mock = createMockCollection<User>('bharatpulse_admin_users', seedUsers)

/** A user as the REST API gives it. It never sends the password. */
interface ApiUser {
  id: number
  name: string
  email: string
  mobile: string
  role: UserRole
  status: ApiStatus
  created_at: string
  updated_at: string
}

const fromApi = (user: ApiUser): User => ({
  id: String(user.id),
  name: user.name,
  email: user.email,
  phone: user.mobile,
  role: user.role,
  status: toRecordStatus(user.status),
  createdAt: user.created_at,
  updatedAt: user.updated_at,
})

/** An empty password is left out, which keeps the current one. */
const toApi = ({ name, email, phone, role, status, password }: UserInput) => ({
  name,
  email,
  mobile: phone,
  role,
  status: toApiStatus(status),
  ...(password ? { password } : {}),
})

/** A 10-digit mobile number: spaces and dashes are dropped. */
const mobileOf = (phone: string) => phone.replace(/[\s-]/g, '')

/** One account per email address and per mobile number. The API checks this too; the sample data needs it here. */
function assertUnique(input: UserInput, exceptId?: string) {
  const others = mock.all().filter(({ id }) => id !== exceptId)
  if (others.some(({ email }) => email.toLowerCase() === input.email.toLowerCase())) {
    throw new ApiError(`A user with the email ${input.email} already exists.`, 409)
  }
  if (others.some(({ phone }) => mobileOf(phone) === mobileOf(input.phone))) {
    throw new ApiError(`A user with the mobile number ${input.phone} already exists.`, 409)
  }
}

const clean = (input: UserInput): UserInput => ({
  ...input,
  name: input.name.trim(),
  email: input.email.trim().toLowerCase(),
  phone: mobileOf(input.phone.trim()),
})

/** The sample data keeps no passwords. */
function withoutPassword(input: UserInput): Omit<UserInput, 'password'> {
  const rest: Partial<UserInput> = { ...input }
  delete rest.password
  return rest as Omit<UserInput, 'password'>
}

/** What the Manage Users list asks for. `page` counts from 0, as the table does. */
export interface UserQuery {
  page: number
  limit: number
  search: string
  status: StatusFilter
}

/** The sample data, searched and paged the way the API does it. */
async function mockPage({ page, limit, search, status }: UserQuery): Promise<Page<User>> {
  const text = search.trim().toLowerCase()
  // Sample users saved in this browser with an old role (editor, user) show as Admins.
  const rows = (await mock.list()).map((user) => (isUserRole(user.role) ? user : { ...user, role: 'admin' as const })).filter(
    (user) =>
      (status === 'all' || user.status === status) &&
      (!text || `${user.name} ${user.email} ${user.phone}`.toLowerCase().includes(text)),
  )
  return { rows: rows.slice(page * limit, (page + 1) * limit), total: rows.length }
}

/** One page of users, newest first. The API searches the name, email and mobile number. */
export async function listUsers(query: UserQuery, signal?: AbortSignal): Promise<Page<User>> {
  if (USE_MOCK_CORE) return mockPage(query)
  const page = await apiGetPage<ApiUser>(
    ENDPOINT,
    {
      page: query.page + 1,
      limit: query.limit,
      search: query.search.trim(),
      status: query.status === 'all' ? undefined : toApiStatus(query.status),
    },
    signal,
  )
  return { rows: page.rows.map(fromApi), total: page.total }
}

/** Adds a user who signs in with the password given. The API stores it hashed. */
export async function createUser(input: UserInput): Promise<User> {
  const body = clean(input)
  if (USE_MOCK_CORE) {
    assertUnique(body)
    const now = new Date().toISOString()
    return mock.insert({ ...withoutPassword(body), id: crypto.randomUUID(), createdAt: now, updatedAt: now })
  }
  return fromApi(await apiPost<ApiUser>(ENDPOINT, toApi(body)))
}

/** Saves the Edit form. An empty password keeps the current one; a new one signs the user out everywhere. */
export async function updateUser(id: string, input: UserInput): Promise<User> {
  const body = clean(input)
  if (USE_MOCK_CORE) {
    assertUnique(body, id)
    return mock.update(id, withoutPassword(body))
  }
  return fromApi(await apiPut<ApiUser>(`${ENDPOINT}/${id}`, toApi(body)))
}

/** Switched off, a user cannot sign in, and their token stops working at once. */
export async function setUserStatus(id: string, status: RecordStatus): Promise<User> {
  if (USE_MOCK_CORE) return mock.update(id, { status })
  return fromApi(await apiPatch<ApiUser>(`${ENDPOINT}/${id}/status`, { status: toApiStatus(status) }))
}

/** Deletes a user for good. The API refuses to delete the signed-in admin. */
export async function deleteUser(id: string): Promise<void> {
  if (USE_MOCK_CORE) return mock.remove(id)
  await apiDelete(`${ENDPOINT}/${id}`)
}
