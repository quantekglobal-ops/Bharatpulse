import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'
import { AppCard } from '@/components/common/AppCard'
import { AppStatTile } from '@/components/common/AppStatTile'
import { AppTypography } from '@/components/common/AppTypography'
import { calculatorPanelStyles as styles } from '@/theme/styles'

interface CalculatorPanelProps {
  title: string
  /** The input fields. */
  children: ReactNode
  resultLabel: string
  /** Left out while an input is not valid. */
  result?: string
  details?: { label: string; value: string }[]
  note?: string
}

/** Inputs of a calculator beside its result; the result comes below on phones. */
export function CalculatorPanel({ title, children, resultLabel, result, details = [], note }: CalculatorPanelProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, md: 6 }}>
        <AppCard aria-label={title} sx={styles.inputs}>
          <AppTypography variant="h6" component="h2" sx={styles.title}>
            {title}
          </AppTypography>
          <Stack spacing={2}>{children}</Stack>
        </AppCard>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <AppCard aria-label={resultLabel} sx={styles.result}>
          <Box aria-live="polite">
            <AppTypography variant="subtitle1" component="h2">
              {resultLabel}
            </AppTypography>
            <AppTypography variant="h3" component="p" color="primary.main" sx={styles.value}>
              {result ?? '—'}
            </AppTypography>
          </Box>
          {details.length > 0 && (
            <Grid container component="dl" spacing={1} sx={styles.details}>
              {details.map(({ label, value }) => (
                <Grid key={label} size={6}>
                  <AppStatTile label={label}>{value}</AppStatTile>
                </Grid>
              ))}
            </Grid>
          )}
          {note && (
            <AppTypography variant="caption" component="p" color="text.secondary" sx={styles.note}>
              {note}
            </AppTypography>
          )}
        </AppCard>
      </Grid>
    </Grid>
  )
}
