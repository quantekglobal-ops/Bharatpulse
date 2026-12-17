import Grid from '@mui/material/Grid'
import { AppButton } from '@/components/common/AppButton'
import { AppCard } from '@/components/common/AppCard'
import { AppTypography } from '@/components/common/AppTypography'
import { EmptyState } from '@/components/common/EmptyState'
import { routes } from '@/constants/routes'
import { categories } from '@/features/user/categories'
import { savedListStyles as styles } from '@/theme/styles'
import type { MarketRows } from '@/types/category'
import { RecordCard } from './RecordCard'

interface SavedListProps {
  rows: MarketRows
  savedIds: string[]
}

export function SavedList({ rows, savedIds }: SavedListProps) {
  const items = categories.flatMap((category) =>
    rows[category.slug]
      .filter((row) => savedIds.includes(row.id))
      .map((row) => ({ category, row })),
  )

  if (items.length === 0) {
    return (
      <AppCard>
        <EmptyState
          title="No saved items yet"
          message="Tap the star on any price, stock or Panchangam card to save it here."
          action={<AppButton to={routes.search}>Browse live data</AppButton>}
        />
      </AppCard>
    )
  }

  return (
    <Grid container component="ul" spacing={1.5}>
      {items.map(({ category, row }) => (
        <Grid key={row.id} component="li" size={{ xs: 12, md: 6, lg: 4 }}>
          <AppTypography variant="caption" component="p" color="primary.main" sx={styles.category}>
            {category.title}
          </AppTypography>
          <AppCard component="div">
            <RecordCard category={category} row={row} />
          </AppCard>
        </Grid>
      ))}
    </Grid>
  )
}
