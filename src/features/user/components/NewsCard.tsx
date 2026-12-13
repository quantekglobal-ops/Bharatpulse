import type { ReactNode } from 'react'
import { AppTypography } from '@/components/common/AppTypography'
import { Highlight } from './Highlight'
import { RecordHeading } from './RecordHeading'
import { RecordShell } from './RecordShell'

interface NewsCardProps {
  id: string
  headline: string
  details: string
  /** Chips and small text above the headline. */
  badges: ReactNode
}

/** A news item in any category. */
export function NewsCard({ id, headline, details, badges }: NewsCardProps) {
  return (
    <RecordShell>
      <RecordHeading id={id} title={headline} badges={badges} />
      <AppTypography variant="body2" color="text.secondary">
        <Highlight text={details} />
      </AppTypography>
    </RecordShell>
  )
}
