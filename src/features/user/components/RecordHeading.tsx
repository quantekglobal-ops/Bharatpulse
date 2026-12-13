import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'
import { AppTypography } from '@/components/common/AppTypography'
import { Highlight } from './Highlight'
import { SaveButton } from './SaveButton'

interface RecordHeadingProps {
  id: string
  title: string
  /** Small text above the title. */
  eyebrow?: string
  /** Chips shown above the title. */
  badges?: ReactNode
  /** What the Save button calls this record; defaults to the title. */
  saveName?: string
}

/** Top of every record card: title and Save button. */
export function RecordHeading({ id, title, eyebrow, badges, saveName = title }: RecordHeadingProps) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        {badges && (
          <Stack direction="row" sx={{ flexWrap: 'wrap', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
            {badges}
          </Stack>
        )}
        {eyebrow && (
          <AppTypography variant="caption" component="p" color="text.secondary">
            <Highlight text={eyebrow} />
          </AppTypography>
        )}
        <AppTypography variant="subtitle1" component="h3" sx={{ overflowWrap: 'anywhere' }}>
          <Highlight text={title} />
        </AppTypography>
      </Box>
      <SaveButton id={id} name={saveName} />
    </Stack>
  )
}
