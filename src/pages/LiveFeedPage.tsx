import SearchIcon from '@mui/icons-material/Search'
import ViewListIcon from '@mui/icons-material/ViewList'
import { PageContainer } from '@/components/layout/PageContainer'
import { categories } from '@/features/user/categories'
import { CategoryGrid } from '@/features/user/components/CategoryGrid'
import { CombinedFeed } from '@/features/user/components/CombinedFeed'
import { DataGate } from '@/features/user/components/DataGate'
import { AdSlot } from '@/features/user/components/AdSlot'
import { useSearchQuery } from '@/features/user/hooks/useSearchQuery'

/** Records of every category, or the search results among them. */
export default function LiveFeedPage() {
  const query = useSearchQuery()
  const total = categories.length
  return (
    <PageContainer disableGutters>
      <DataGate>
        {(rows) => (
          <>
            {/* Only results are shown while searching. */}
            {!query && (
              <>
                <CategoryGrid rows={rows} />
                <AdSlot position="search-strip" />
              </>
            )}
            <CombinedFeed
              Icon={query ? SearchIcon : ViewListIcon}
              title={query ? 'Search Results' : `All ${total} Categories`}
              subtitle={
                query
                  ? `Matches for "${query}" across all ${total} categories`
                  : `Combined live feed of all ${total} categories`
              }
              rows={rows}
            />
          </>
        )}
      </DataGate>
    </PageContainer>
  )
}
