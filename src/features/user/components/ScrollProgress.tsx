import LinearProgress from '@mui/material/LinearProgress'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { scrollProgressStyles as styles } from '@/theme/styles'

/** On its own so that scrolling re-renders only this bar. */
export function ScrollProgress() {
  return (
    <LinearProgress variant="determinate" aria-hidden value={useScrollProgress()} sx={styles.root} />
  )
}
