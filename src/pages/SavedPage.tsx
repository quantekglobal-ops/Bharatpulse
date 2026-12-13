import StarIcon from '@mui/icons-material/Star'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppCard } from '@/components/common/AppCard'
import { PageContainer } from '@/components/layout/PageContainer'
import { DataGate } from '@/features/user/components/DataGate'
import { FeedHeader } from '@/features/user/components/FeedHeader'
import { SavedList } from '@/features/user/components/SavedList'
import { useSavedItems } from '@/features/user/hooks/useSavedItems'

export default function SavedPage() {
  const { savedIds } = useSavedItems()

  return (
    <PageContainer disableGutters>
      <AppCard>
        <FeedHeader
          icon={<AppAvatar Icon={StarIcon} tone="amber" />}
          title="My Saved Watchlist"
          subtitle="Items you starred"
          count={savedIds.length}
        />
      </AppCard>
      <DataGate>{(rows) => <SavedList rows={rows} savedIds={savedIds} />}</DataGate>
    </PageContainer>
  )
}
