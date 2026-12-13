import { AppChip } from '@/components/common/AppChip'
import { AppTypography } from '@/components/common/AppTypography'
import { Highlight } from '@/features/user/components/Highlight'
import { NewsCard } from '@/features/user/components/NewsCard'
import type { RecordCardProps } from '@/types/category'
import type { NewsRow } from '@/types/news'

export function TopicNewsCard({ row }: RecordCardProps<NewsRow>) {
  return (
    <NewsCard
      id={row.id}
      headline={row.headline}
      details={row.details}
      badges={
        <>
          <AppChip
            tone="blue"
            label={
              <>
                #{row.rank} <Highlight text={row.topic} />
              </>
            }
          />
          <AppTypography variant="caption" color="text.secondary">
            <Highlight text={[row.date, row.source].filter(Boolean).join(' · ')} />
          </AppTypography>
        </>
      }
    />
  )
}
