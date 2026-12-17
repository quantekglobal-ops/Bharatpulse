import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Card from '@mui/material/Card'
import type { SxProps, Theme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useEffect, useRef, useState } from 'react'
import { appImageCarouselStyles as styles } from '@/theme/styles'
import { AppImageAd } from './AppImageAd'
import type { AppImageAdProps } from './AppImageAd'

export interface AppImageCarouselItem extends Omit<AppImageAdProps, 'sx' | 'loading'> {
  id: string
}

interface AppImageCarouselProps {
  items: AppImageCarouselItem[]
  /** Name of the whole set, for screen readers. */
  label: string
  /** Milliseconds each image stays before the next slides in. */
  interval?: number
  /** Height of the images; see AppImageAd. */
  height?: AppImageAdProps['height']
  sx?: SxProps<Theme>
}

const SWIPE_DISTANCE = 40

/**
 * Banner images that slide in one at a time, with a dot for each.
 * Waits while pointed at or focused, and only moves on its own when motion is welcome.
 */
export function AppImageCarousel({ items, label, interval = 5000, height, sx }: AppImageCarouselProps) {
  const [active, setActive] = useState(0)
  const [held, setHeld] = useState(false)
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const swipeStart = useRef<number | null>(null)
  const count = items.length
  const current = active < count ? active : 0

  useEffect(() => {
    if (count < 2 || held || reduceMotion) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % count)
    }, interval)
    return () => window.clearInterval(timer)
  }, [count, held, reduceMotion, interval])

  if (count === 0) return null

  const go = (step: number) => setActive((current + step + count) % count)

  return (
    <Card
      component="section"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setHeld(false)}
      onTouchStart={(event) => (swipeStart.current = event.touches[0].clientX)}
      onTouchEnd={(event) => {
        if (swipeStart.current === null) return
        const distance = event.changedTouches[0].clientX - swipeStart.current
        swipeStart.current = null
        if (Math.abs(distance) > SWIPE_DISTANCE) go(distance < 0 ? 1 : -1)
      }}
      sx={[styles.root, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      <Box sx={styles.track(current, reduceMotion)}>
        {items.map(({ id, ...item }, index) => (
          <Box
            key={id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
            // Only the image in view can be reached.
            inert={index !== current}
            sx={styles.slide}
          >
            <AppImageAd {...item} loading="eager" height={height} sx={styles.slideAd} />
          </Box>
        ))}
      </Box>
      {count > 1 && (
        <Box sx={styles.dots}>
          {items.map(({ id }, index) => (
            <ButtonBase
              key={id}
              aria-label={`Show ad ${index + 1} of ${count}`}
              aria-current={index === current ? 'true' : undefined}
              onClick={() => setActive(index)}
              sx={styles.dotButton}
            >
              <Box component="span" sx={styles.dot(index === current, reduceMotion)} />
            </ButtonBase>
          ))}
        </Box>
      )}
    </Card>
  )
}
