import axios from 'axios'
import { API_BASE_URL } from '@/constants/app'
import type { RecordStatus } from '@/interfaces/common'
import { readSession } from './authStorage'

/** The one shape of request error the rest of the panel sees. */
export class ApiError extends Error {
  readonly status: number | undefined

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/** The single API client: every request gets the signed-in token as `Authorization: Bearer <token>`. */
export const apiClient = axios.create({ baseURL: API_BASE_URL, timeout: 15_000 })

/** Called when the API refuses the token: expired, invalid, or the user was switched off. Set by the AuthProvider. */
let onUnauthorized: (() => void) | null = null

export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler
}

apiClient.interceptors.request.use((config) => {
  const session = readSession()
  if (session) config.headers.Authorization = `Bearer ${session.token}`
  return config
})

apiClient.interceptors.response.use(undefined, (error: unknown) => {
  // Cancelled requests are not failures.
  if (axios.isCancel(error) || !axios.isAxiosError(error)) return Promise.reject(error)
  const status = error.response?.status
  // Only a request that sent a token can end a session: a wrong password at sign-in is also a 401.
  if (status === 401 && error.config?.headers?.Authorization) onUnauthorized?.()
  // The API's own message, when it sends one, says more than axios does.
  const data: unknown = error.response?.data
  const apiMessage =
    typeof data === 'object' && data !== null && 'message' in data && typeof data.message === 'string'
      ? data.message
      : undefined
  const message = apiMessage ?? (error.response ? error.message : 'The server cannot be reached. Check that the API is running.')
  return Promise.reject(new ApiError(message, status))
})

/** A message fit to show the user, from any error. */
export function errorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  return error instanceof Error && error.message ? error.message : fallback
}

// ---------------------------------------------------------------- the REST API's answers

export interface Pagination {
  page: number
  limit: number
  total: number
}

/** Every answer of the REST API: `{ success, message, data, pagination? }`. */
interface Envelope<T> {
  success: boolean
  message: string
  data: T
  pagination?: Pagination
}

/** One page of a list, and how many rows there are in all. */
export interface Page<T> {
  rows: T[]
  total: number
}

type Params = Record<string, string | number | undefined>

/** Leaves out empty filters, which the API would refuse. */
function cleanParams(params: Params = {}): Params {
  return Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined && value !== ''))
}

export async function apiGet<T>(url: string, params?: Params, signal?: AbortSignal): Promise<T> {
  const { data } = await apiClient.get<Envelope<T>>(url, { params: cleanParams(params), signal })
  return data.data
}

export async function apiGetPage<T>(url: string, params: Params, signal?: AbortSignal): Promise<Page<T>> {
  const { data } = await apiClient.get<Envelope<T[]>>(url, { params: cleanParams(params), signal })
  return { rows: data.data, total: data.pagination?.total ?? data.data.length }
}

/** The most rows the API gives at once. */
const API_MAX_LIMIT = 100

/** Every row of a list, a page at a time, for screens that search and page on their own. */
export async function apiGetAll<T>(url: string, params?: Params, signal?: AbortSignal): Promise<T[]> {
  const rows: T[] = []
  for (let page = 1; ; page += 1) {
    const next = await apiGetPage<T>(url, { ...params, page, limit: API_MAX_LIMIT }, signal)
    rows.push(...next.rows)
    if (next.rows.length < API_MAX_LIMIT || rows.length >= next.total) return rows
  }
}

export async function apiPost<T>(url: string, body: unknown): Promise<T> {
  const { data } = await apiClient.post<Envelope<T>>(url, body)
  return data.data
}

export async function apiPut<T>(url: string, body: unknown): Promise<T> {
  const { data } = await apiClient.put<Envelope<T>>(url, body)
  return data.data
}

export async function apiPatch<T>(url: string, body: unknown): Promise<T> {
  const { data } = await apiClient.patch<Envelope<T>>(url, body)
  return data.data
}

export async function apiDelete(url: string): Promise<void> {
  await apiClient.delete(url)
}

/** The API's status is 1 (active) or 0 (inactive). */
export type ApiStatus = 0 | 1

export const toRecordStatus = (status: ApiStatus): RecordStatus => (status === 1 ? 'active' : 'inactive')
export const toApiStatus = (status: RecordStatus): ApiStatus => (status === 'active' ? 1 : 0)
