import axios from 'axios'
import { API_BASE_URL } from '@/constants/app'

/** The one shape of request error the rest of the app sees. */
export class ApiError extends Error {
  readonly status: number | undefined

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export const apiClient = axios.create({ baseURL: API_BASE_URL, timeout: 15_000 })

apiClient.interceptors.response.use(undefined, (error: unknown) => {
  // Cancelled requests are not failures; TanStack Query ignores them.
  if (axios.isCancel(error) || !axios.isAxiosError(error)) return Promise.reject(error)
  return Promise.reject(new ApiError(error.message, error.response?.status))
})
