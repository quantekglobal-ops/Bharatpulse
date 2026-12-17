import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import type { GridProps } from '@mui/material/Grid'
import type { ReactNode } from 'react'
import { categoryTilesStyles as styles } from '@/theme/styles'
import { CategoryTile } from './CategoryTile'
import type { TileCategory } from './CategoryTile'

interface CategoryTileItem {
  category: TileCategory
  count?: number
  /** Shown instead of the count. */
  caption?: string
  /** Defaults to the category's live data. */
  to?: string
}

/** `strip` scrolls sideways, `small` is four across, or fewer where the names would not fit. */
type TileLayout = 'grid' | 'strip' | 'small'

interface CategoryTilesProps {
  items: CategoryTileItem[]
  layout?: TileLayout
  headingLevel?: 'h2' | 'h3'
  /**
   * Full-width content, such as an ad, after this many rows of tiles, however many tiles fit in a row.
   * Only for the `small` layout, which is a CSS grid.
   */
  insert?: { afterRows: number; content: ReactNode }
}

const layouts: Record<TileLayout, Pick<GridProps, 'size' | 'spacing' | 'sx'>> = {
  grid: { size: { xs: 4, md: 3, lg: 2 }, spacing: 1.25, sx: styles.grid },
  strip: { size: 'auto', spacing: 1.25, sx: styles.strip },
  small: { spacing: { xs: 0.5, sm: 1.5 }, sx: styles.small },
}

/** Category tiles as a list. */
export function CategoryTiles({ items, layout = 'grid', headingLevel, insert }: CategoryTilesProps) {
  const { size, spacing, sx } = layouts[layout]
  return (
    <Grid container component="ul" spacing={spacing} sx={sx}>
      {items.map(({ category, count, caption, to }) => (
        <Grid key={category.slug} component="li" size={size} sx={styles.item}>
          <CategoryTile
            category={category}
            count={count}
            caption={caption}
            to={to}
            compact={layout === 'strip'}
            size={layout === 'small' ? 'small' : 'medium'}
            headingLevel={headingLevel}
          />
        </Grid>
      ))}
      {insert && layout === 'small' && (
        // Its own row: the tiles after it flow on to the rows below.
        <Box component="li" sx={styles.insert(insert.afterRows)}>
          {insert.content}
        </Box>
      )}
    </Grid>
  )
}
