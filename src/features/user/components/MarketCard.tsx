import Grid from '@mui/material/Grid'
import { marketCardStyles as styles } from '@/theme/styles'
import type { Column, RecordRow } from '@/types/category'
import { MetricTile } from './MetricTile'
import { RecordHeading } from './RecordHeading'
import { RecordShell } from './RecordShell'

interface MarketCardProps<Row extends RecordRow> {
  row: Row
  eyebrow: string
  title: string
  columns: Column<Row>[]
  onlyColumn?: string
}

/** Price/stock card: heading plus one tile per metric column. */
export function MarketCard<Row extends RecordRow>({
  row,
  eyebrow,
  title,
  columns,
  onlyColumn,
}: MarketCardProps<Row>) {
  const metrics = columns.filter(
    (column) => column.metric && (!onlyColumn || column.key === onlyColumn),
  )

  return (
    <RecordShell>
      <RecordHeading id={row.id} eyebrow={eyebrow} title={title} />
      <Grid container component="dl" spacing={0.75} sx={styles.metrics}>
        {metrics.map((column) => (
          <Grid key={column.key} size={6}>
            <MetricTile column={column as Column} row={row} />
          </Grid>
        ))}
      </Grid>
    </RecordShell>
  )
}
