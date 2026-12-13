import type { SvgIconComponent } from '@mui/icons-material'
import Box from '@mui/material/Box'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppCard } from '@/components/common/AppCard'
import { EmptyState } from '@/components/common/EmptyState'
import { routes } from '@/constants/routes'
import { categories } from '@/features/user/categories'
import { useSearchQuery } from '@/features/user/hooks/useSearchQuery'
import type { MarketRows } from '@/types/category'
import { searchRows } from '@/utils/search'
import { FeedHeader } from './FeedHeader'
import { FeedSectionHeader } from './FeedSectionHeader'
import { RecordList } from './RecordList'

interface CombinedFeedProps {
  Icon: SvgIconComponent
  title: string
  subtitle: string
  rows: MarketRows
}

/** Records from every category, grouped, filtered by the active search. */
export function CombinedFeed({ Icon, title, subtitle, rows }: CombinedFeedProps) {
  const query = useSearchQuery()
  const groups = categories
    .map((category) => ({ category, matches: searchRows(category, rows[category.slug], query) }))
    .filter((group) => group.matches.length > 0)
  const total = groups.reduce((sum, group) => sum + group.matches.length, 0)

  return (
    <AppCard aria-label={title}>
      <FeedHeader
        icon={<AppAvatar Icon={Icon} tone="blue" />}
        title={title}
        subtitle={subtitle}
        count={total}
      />
      {groups.map(({ category, matches }) => (
        <Box component="section" key={category.slug} aria-label={category.title}>
          <FeedSectionHeader
            title={category.title}
            count={matches.length}
            to={routes.searchCategory(category.slug)}
          />
          <RecordList category={category} rows={matches} />
        </Box>
      ))}
      {total === 0 && (
        <EmptyState
          title="No matching records found"
          message={`Nothing matches "${query}" in any of the ${categories.length} categories.`}
        />
      )}
    </AppCard>
  )
}
