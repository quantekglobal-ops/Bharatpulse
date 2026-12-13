import { AppChip } from '@/components/common/AppChip'
import { AppTypography } from '@/components/common/AppTypography'
import type { PanchangamRow } from '@/data/panchangam'
import { Highlight } from '@/features/user/components/Highlight'
import { RecordHeading } from '@/features/user/components/RecordHeading'
import { RecordShell } from '@/features/user/components/RecordShell'
import type { RecordCardProps } from '@/types/category'

const backgrounds = { good: 'success.light', avoid: 'warning.light', neutral: 'background.paper' }

function getMood(attribute: string): keyof typeof backgrounds {
  if (attribute.includes('(Auspicious)')) return 'good'
  return attribute.includes('(Avoid)') ? 'avoid' : 'neutral'
}

export function PanchangamCard({ row }: RecordCardProps<PanchangamRow>) {
  const mood = getMood(row.attribute)

  return (
    <RecordShell background={backgrounds[mood]}>
      <RecordHeading
        id={row.id}
        title={row.attribute.replace(/ \((Avoid|Auspicious)\)/, '')}
        badges={
          mood !== 'neutral' && (
            <AppChip
              color={mood === 'good' ? 'success' : 'warning'}
              label={mood === 'good' ? 'Auspicious' : 'Avoid'}
            />
          )
        }
      />
      <AppTypography variant="body1">
        <Highlight text={row.details} />
      </AppTypography>
    </RecordShell>
  )
}
