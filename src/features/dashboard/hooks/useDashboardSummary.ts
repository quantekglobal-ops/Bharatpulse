import { useAsyncData } from '@/hooks/useAsyncData'
import { getDashboardSummary } from '@/services/dashboardService'

/** Loads the dashboard's figures, and again on `reload`. */
export function useDashboardSummary() {
  return useAsyncData(getDashboardSummary)
}
