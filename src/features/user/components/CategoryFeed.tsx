import Stack from '@mui/material/Stack'
import { useState } from 'react'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppButton } from '@/components/common/AppButton'
import { AppCard } from '@/components/common/AppCard'
import { EmptyState } from '@/components/common/EmptyState'
import { routes } from '@/constants/routes'
import { categories } from '@/features/user/categories'
import { useSearchQuery } from '@/features/user/hooks/useSearchQuery'
import type { Category, RecordRow } from '@/types/category'
import { categoryFeedStyles as styles } from '@/theme/styles'
import { searchRows } from '@/utils/search'
import { FeedHeader } from './FeedHeader'
import { FilterChips } from './FilterChips'
import { RecordList } from './RecordList'
import type { ViewMode } from './RecordList'

interface CategoryFeedProps {
  category: Category
  rows: RecordRow[]
}

/** One category: header, filter chips and its records. */
export function CategoryFeed({ category, rows }: CategoryFeedProps) {
  const [filterValue, setFilterValue] = useState<string | null>(null)
  const [view, setView] = useState<ViewMode>('cards')
  const query = useSearchQuery()
  const { filter } = category

  const filtered = !filterValue
    ? rows
    : filter?.kind === 'row'
      ? rows.filter((row) => row[filter.key] === filterValue)
      : rows.filter((row) => row[filterValue])
  const visible = searchRows(category, filtered, query)
  const onlyColumn = filter?.kind === 'column' ? (filterValue ?? undefined) : undefined
  // A tool, such as the currency converter, takes the place of the records.
  const Panel = filterValue ? category.panels?.[filterValue] : undefined

  return (
    <AppCard aria-label={category.title}>
      <FeedHeader
        icon={<AppAvatar Icon={category.Icon} tone={category.tone} look="solid" />}
        title={category.title}
        subtitle={category.subtitle}
        count={Panel ? undefined : visible.length}
        actions={
          <Stack direction="row" spacing={1}>
            <AppButton
              variant="outlined"
              onClick={() => setView(view === 'cards' ? 'table' : 'cards')}
              sx={styles.viewToggle}
            >
              {view === 'cards' ? 'Table View' : 'Grid Cards'}
            </AppButton>
            <AppButton variant="outlined" to={routes.search}>
              {`All ${categories.length}`}
            </AppButton>
          </Stack>
        }
      />
      <FilterChips category={category} value={filterValue} onChange={setFilterValue} />
      {Panel ? (
        <Panel />
      ) : visible.length > 0 ? (
        <RecordList category={category} rows={visible} view={view} onlyColumn={onlyColumn} />
      ) : (
        <EmptyState
          title="No matching records found"
          message={`Try searching all ${categories.length} categories or clearing the filter.`}
        />
      )}
    </AppCard>
  )
}
