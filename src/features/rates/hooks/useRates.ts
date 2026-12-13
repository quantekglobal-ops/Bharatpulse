import { useQuery } from '@tanstack/react-query'
import { getHistory, getQuotes, getStateRates } from '@/services/rateService'
import type { HistoryParams, QuotesParams, StateRatesParams } from '@/services/rateService'

export const useQuotes = (params: QuotesParams) =>
  useQuery({
    queryKey: ['rates', 'quotes', params],
    queryFn: ({ signal }) => getQuotes(params, signal),
  })

export const useStateRates = (params: StateRatesParams) =>
  useQuery({
    queryKey: ['rates', 'state', params],
    queryFn: ({ signal }) => getStateRates(params, signal),
  })

export const useHistory = (params: HistoryParams) =>
  useQuery({
    queryKey: ['rates', 'history', params],
    queryFn: ({ signal }) => getHistory(params, signal),
  })
