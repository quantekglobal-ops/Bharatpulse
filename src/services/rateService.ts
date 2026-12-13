import { USE_MOCK_DATA } from '@/constants/app'
import type { PlaceQuotes, RatePoint, StateRates } from '@/interfaces/rates'
import { apiClient } from './apiClient'

export interface QuotesParams {
  stateId: string
  /** Leave out for the state average. */
  cityId?: string
  date: string
}

export interface StateRatesParams {
  productId: string
  stateId: string
  date: string
}

export interface HistoryParams {
  productId: string
  cityId: string
  days: number
}

const loadMock = () => import('./mock/mockRates')

/** Every product's price in one place on one day. */
export async function getQuotes(params: QuotesParams, signal?: AbortSignal): Promise<PlaceQuotes> {
  if (USE_MOCK_DATA) return (await loadMock()).mockQuotes(params)
  return (await apiClient.get<PlaceQuotes>('/rates/quotes', { params, signal })).data
}

/** One product's price in every city of a state. */
export async function getStateRates(
  params: StateRatesParams,
  signal?: AbortSignal,
): Promise<StateRates> {
  if (USE_MOCK_DATA) return (await loadMock()).mockStateRates(params)
  return (await apiClient.get<StateRates>('/rates/state', { params, signal })).data
}

/** Daily prices, oldest first, ending on the latest day. */
export async function getHistory(params: HistoryParams, signal?: AbortSignal): Promise<RatePoint[]> {
  if (USE_MOCK_DATA) return (await loadMock()).mockHistory(params)
  return (await apiClient.get<RatePoint[]>('/rates/history', { params, signal })).data
}
