import { useQuery } from '@tanstack/react-query'
import { getMarketRows } from '@/services/marketService'

export const useMarketData = () =>
  useQuery({ queryKey: ['market-rows'], queryFn: ({ signal }) => getMarketRows(signal) })
