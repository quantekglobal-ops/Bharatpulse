import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'
import { recordShellStyles as styles } from '@/theme/styles'

interface RecordShellProps {
  /** Theme colour, e.g. "success.light". */
  background?: string
  children: ReactNode
}

/** A divided row on phones, a bordered tile in the md+ grid. */
export function RecordShell({ background = 'background.paper', children }: RecordShellProps) {
  return (
    <Stack component="article" spacing={1} sx={styles.root(background)}>
      {children}
    </Stack>
  )
}
