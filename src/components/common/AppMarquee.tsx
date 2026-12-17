import Box from '@mui/material/Box'
import type { ReactNode } from 'react'
import { appMarqueeStyles as styles } from '@/theme/styles'

interface AppMarqueeProps {
  /** Rendered `copies` times for a seamless loop; `isCopy` marks the ones to hide from assistive tech. */
  children: (isCopy: boolean) => ReactNode
  /** Seconds for one full loop. */
  duration: number
  paused?: boolean
  /** All but one copy together must be as wide as the strip, or a gap shows. */
  copies?: number
}

/** Endless horizontal strip. Stops on hover and focus; scrolls by hand with reduced motion. */
export function AppMarquee({ children, duration, paused = false, copies = 2 }: AppMarqueeProps) {
  return (
    <Box sx={styles.root}>
      <Box sx={styles.track(duration, paused, copies)}>
        {Array.from({ length: copies }, (_, index) => (
          <Box key={index} aria-hidden={index > 0} sx={styles.copy}>
            {children(index > 0)}
          </Box>
        ))}
      </Box>
    </Box>
  )
}
