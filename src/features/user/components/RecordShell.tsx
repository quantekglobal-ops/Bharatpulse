import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'

interface RecordShellProps {
  /** Theme colour, e.g. "success.light". */
  background?: string
  children: ReactNode
}

/** A divided row on phones, a bordered tile in the md+ grid. */
export function RecordShell({ background = 'background.paper', children }: RecordShellProps) {
  return (
    <Stack
      component="article"
      spacing={1}
      sx={{
        height: '100%',
        p: 1.75,
        border: { md: 1 },
        borderColor: { md: 'divider' },
        borderRadius: { md: 1 },
        bgcolor: background,
      }}
    >
      {children}
    </Stack>
  )
}
