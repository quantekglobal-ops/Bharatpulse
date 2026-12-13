import { AppStatTile } from '@/components/common/AppStatTile'
import type { Column, RecordRow } from '@/types/category'
import { formatValue, getTrend } from '@/utils/format'
import { Highlight } from './Highlight'

const trendColors = { up: 'success.main', down: 'error.main', flat: 'text.secondary' }

interface MetricTileProps {
  column: Column
  row: RecordRow
}

export function MetricTile({ column, row }: MetricTileProps) {
  const raw = row[column.key]
  return (
    <AppStatTile
      label={column.metric ?? column.label}
      color={column.kind === 'change' ? trendColors[getTrend(raw)] : undefined}
    >
      <Highlight text={formatValue(raw, column.kind)} />
    </AppStatTile>
  )
}
