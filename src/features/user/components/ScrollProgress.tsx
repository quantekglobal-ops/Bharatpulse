import LinearProgress from '@mui/material/LinearProgress'
import { useScrollProgress } from '@/hooks/useScrollProgress'

/** On its own so that scrolling re-renders only this bar. */
export function ScrollProgress() {
  return (
    <LinearProgress
      variant="determinate"
      aria-hidden
      value={useScrollProgress()}
      sx={{
        '& .MuiLinearProgress-bar': {
          background: (theme) => theme.palette.gradients.progress,
          transition: 'none',
        },
      }}
    />
  )
}
