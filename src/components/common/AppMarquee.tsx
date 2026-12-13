import Box from '@mui/material/Box'
import { keyframes } from '@mui/material/styles'
import type { ReactNode } from 'react'

const slide = keyframes({ to: { transform: 'translateX(calc(-100% / var(--copies)))' } })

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
    <Box sx={{ overflow: 'hidden', '@media (prefers-reduced-motion: reduce)': { overflowX: 'auto' } }}>
      <Box
        sx={{
          display: 'flex',
          width: 'max-content',
          '--copies': copies,
          '@media (prefers-reduced-motion: no-preference)': {
            animation: `${slide} ${duration}s linear infinite`,
            animationPlayState: paused ? 'paused' : 'running',
            '&:hover, &:focus-within': { animationPlayState: 'paused' },
          },
        }}
      >
        {Array.from({ length: copies }, (_, index) => (
          <Box key={index} aria-hidden={index > 0} sx={{ display: 'flex' }}>
            {children(index > 0)}
          </Box>
        ))}
      </Box>
    </Box>
  )
}
