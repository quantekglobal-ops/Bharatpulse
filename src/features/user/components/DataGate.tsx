import type { ReactNode } from 'react'
import { QueryState } from '@/components/common/QueryState'
import { useMarketData } from '@/features/user/hooks/useMarketData'
import type { MarketRows } from '@/types/category'

/** Renders children once the feed rows are loaded. */
export function DataGate({ children }: { children: (rows: MarketRows) => ReactNode }) {
  return <QueryState query={useMarketData()}>{children}</QueryState>
}
