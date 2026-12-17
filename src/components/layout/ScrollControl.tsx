import PauseIcon from '@mui/icons-material/Pause'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AppButton } from '@/components/common/AppButton'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTypography } from '@/components/common/AppTypography'
import { SCROLL_CONTROL, useSlowScroll } from '@/hooks/useSlowScroll'
import { useAppDispatch, useAppSelector } from '@/hooks/useStore'
import { setAutoScroll } from '@/store/preferencesSlice'
import { scrollControlStyles as styles } from '@/theme/styles'

const SPEEDS = [0.5, 1, 2]

interface ScrollControlProps {
  /**
   * Keeps a gap of the control's size in a bar, such as the page title strip, so nothing in the bar runs under it.
   * The control itself is always fixed under the header, at the top right, and stays there while the page scrolls.
   */
  inline?: boolean
}

interface Size {
  width: number
  height: number
}

/** The control's size, for the gap that keeps its place in a bar. Changes when the speed button shows or hides. */
function useControlSize(inline: boolean) {
  const controlRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<Size | null>(null)

  useEffect(() => {
    const control = controlRef.current
    if (!inline || !control) return
    const observer = new ResizeObserver(() => {
      const { width, height } = control.getBoundingClientRect()
      setSize({ width, height })
    })
    observer.observe(control)
    return () => observer.disconnect()
  }, [inline])

  return { controlRef, size }
}

/** Button on every screen that stops and starts the slow scrolling of the page. */
export function ScrollControl({ inline = false }: ScrollControlProps) {
  const enabled = useAppSelector(({ preferences }) => preferences.autoScroll)
  const dispatch = useAppDispatch()
  const { pathname } = useLocation()
  const [speed, setSpeed] = useState(1)
  useSlowScroll({ enabled, speed, page: pathname })

  const { controlRef, size } = useControlSize(inline)

  const nextSpeed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]

  return (
    // In a bar: an empty gap of the control's size, so nothing in the bar runs under it.
    <Box sx={styles.spot(inline ? size : null)}>
      <Paper
        role="group"
        aria-label="Page scrolling"
        ref={controlRef}
        elevation={6}
        {...{ [SCROLL_CONTROL]: '' }}
        sx={styles.root}
      >
        {/* A small gold icon; its name and tooltip say what it does. */}
        <AppIconButton
          label={enabled ? 'Pause scrolling' : 'Scroll the page slowly'}
          size="small"
          onClick={() => dispatch(setAutoScroll(!enabled))}
          sx={styles.toggle}
        >
          {enabled ? <PauseIcon fontSize="small" /> : <PlayArrowIcon fontSize="small" />}
        </AppIconButton>
        {/* A small title beside the icon. Screen readers have the button's own name. */}
        <AppTypography
          variant="caption"
          component="span"
          aria-hidden
          sx={styles.label}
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
            sx={styles.speed}
          >
            {`${speed}x`}
          </AppButton>
        )}
      </Paper>
    </Box>
  )
}
