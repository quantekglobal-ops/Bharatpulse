import PauseIcon from '@mui/icons-material/Pause'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AppButton } from '@/components/common/AppButton'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTypography } from '@/components/common/AppTypography'
import { SITE_HEADER_HEIGHT } from '@/constants/layout'
import { SCROLL_CONTROL, useSlowScroll } from '@/hooks/useSlowScroll'
import { useAppDispatch, useAppSelector } from '@/hooks/useStore'
import { setAutoScroll } from '@/store/preferencesSlice'

const SPEEDS = [0.5, 1, 2]

interface ScrollControlProps {
  /**
   * Part of a bar, such as the page title strip, instead of floating under the header.
   * It still floats under the header once the bar has scrolled out of view, so Pause stays in reach.
   */
  inline?: boolean
}

interface Size {
  width: number
  height: number
}

/** Size of the inline spot while the control floats away from it, or null while it sits there. */
function useDockedSize(inline: boolean) {
  const spotRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<Size | null>(null)

  useEffect(() => {
    const spot = spotRef.current
    if (!inline || !spot) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        const above = !entry.isIntersecting && entry.boundingClientRect.top < SITE_HEADER_HEIGHT
        const { width, height } = entry.boundingClientRect
        setSize(above ? { width, height } : null)
      },
      { rootMargin: `-${SITE_HEADER_HEIGHT}px 0px 0px 0px` },
    )
    observer.observe(spot)
    return () => observer.disconnect()
  }, [inline])

  return { spotRef, size }
}

/** Button on every screen that stops and starts the slow scrolling of the page. */
export function ScrollControl({ inline = false }: ScrollControlProps) {
  const enabled = useAppSelector(({ preferences }) => preferences.autoScroll)
  const dispatch = useAppDispatch()
  const { pathname } = useLocation()
  const [speed, setSpeed] = useState(1)
  useSlowScroll({ enabled, speed, page: pathname })

  const { spotRef, size } = useDockedSize(inline)
  const floating = !inline || size !== null

  const nextSpeed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]

  return (
    // Keeps the inline spot's size while the control floats, so the bar does not shift.
    <Box ref={spotRef} sx={{ flexShrink: 0, ...size }}>
      <Paper
        role="group"
        aria-label="Page scrolling"
        elevation={floating ? 6 : 0}
        variant={floating ? 'elevation' : 'outlined'}
        {...{ [SCROLL_CONTROL]: '' }}
        sx={{
          ...(floating && { position: 'fixed', right: { xs: 12, md: 24 }, top: SITE_HEADER_HEIGHT + 8, zIndex: 'appBar' }),
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0,
          borderRadius: 6,
          overflow: 'hidden',
          // Gold, like the button.
          bgcolor: 'secondary.light',
          borderColor: 'secondary.main',
        }}
      >
        {/* A small gold icon; its name and tooltip say what it does. */}
        <AppIconButton
          label={enabled ? 'Pause scrolling' : 'Scroll the page slowly'}
          size="small"
          onClick={() => dispatch(setAutoScroll(!enabled))}
          sx={{
            minWidth: 32,
            minHeight: 32,
            p: 0.5,
            color: 'secondary.contrastText',
            bgcolor: 'secondary.main',
            '&:hover': { bgcolor: 'secondary.dark', color: 'common.white' },
          }}
        >
          {enabled ? <PauseIcon fontSize="small" /> : <PlayArrowIcon fontSize="small" />}
        </AppIconButton>
        {/* A small title beside the icon. Screen readers have the button's own name. */}
        <AppTypography
          variant="caption"
          component="span"
          aria-hidden
          sx={{ px: 0.75, color: 'secondary.contrastText', fontWeight: 'fontWeightMedium', lineHeight: 1 }}
        >
          Scroll
        </AppTypography>
        {enabled && (
          <AppButton
            variant="text"
            title="Scroll speed"
            aria-label={`Scroll speed: ${speed}x`}
            onClick={() => setSpeed(nextSpeed)}
            size="small"
            sx={{ borderRadius: 0, minWidth: 36, minHeight: 32, px: 1, py: 0, color: 'secondary.dark' }}
          >
            {`${speed}x`}
          </AppButton>
        )}
      </Paper>
    </Box>
  )
}
