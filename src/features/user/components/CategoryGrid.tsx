import Stack from '@mui/material/Stack'
import { useState } from 'react'
import { AppButton } from '@/components/common/AppButton'
import { AppCard } from '@/components/common/AppCard'
import { AppChip } from '@/components/common/AppChip'
import { AppTypography } from '@/components/common/AppTypography'
import { categories } from '@/features/user/categories'
import type { MarketRows } from '@/types/category'
import { CategoryTiles } from './CategoryTiles'

export function CategoryGrid({ rows }: { rows: MarketRows }) {
  const [compact, setCompact] = useState(true)
  const recordCount = categories.reduce((sum, { slug }) => sum + rows[slug].length, 0)

  return (
    <AppCard aria-label={`${categories.length} Daily Categories`} sx={{ p: 2 }}>
      <Stack spacing={1.5}>
        <Stack direction="row" sx={{ alignItems: 'center', flexWrap: 'wrap', columnGap: 1 }}>
          <AppTypography variant="h6" component="h2">
            {`${categories.length} Daily Categories`}
          </AppTypography>
          <AppChip label={`${recordCount} items`} />
          <AppButton variant="text" onClick={() => setCompact(!compact)} sx={{ ml: 'auto' }}>
            {compact ? 'Show Grid' : 'Compact Strip'}
          </AppButton>
        </Stack>
        <CategoryTiles
          items={categories.map((category) => ({ category, count: rows[category.slug].length }))}
          layout={compact ? 'strip' : 'grid'}
        />
      </Stack>
    </AppCard>
  )
}
