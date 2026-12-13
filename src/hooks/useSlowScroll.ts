import { useEffect } from 'react'

const PIXELS_PER_SECOND = 54
/** How long the page stands still after the user touched, scrolled or moved the mouse. */
const RESUME_DELAY_MS = 1200
/** Time to read the top and the end of a page. */
const REST_MS = 2000

/** Put this attribute on the scroll buttons, so that using them with the keyboard does not stop the page. */
export const SCROLL_CONTROL = 'data-scroll-control'

/** True while the user types, moves through the page with the keyboard, or has a menu or dialog open. */
function isBusy(): boolean {
  const focused = document.activeElement
  if (focused?.matches(':focus-visible') && !focused.closest(`[${SCROLL_CONTROL}]`)) return true
  return document.querySelector('.MuiModal-root:not(.MuiModal-hidden)') !== null
}

interface SlowScrollOptions {
  enabled: boolean
  speed: number
  /** The page that is open; each page starts with a rest. */
  page: string
}

/** Slowly scrolls the page, starting again at the end and standing still while the user is active. */
export function useSlowScroll({ enabled, speed, page }: SlowScrollOptions) {
  useEffect(() => {
    if (!enabled) return
    let touching = false
    let carry = 0
    let frame = 0
    let previous = performance.now()
    let waitUntil = previous + REST_MS
    let atEnd = false

    const wait = (ms: number) => {
      waitUntil = Math.max(waitUntil, performance.now() + ms)
    }

    const step = (now: number) => {
      const elapsed = Math.max(0, Math.min(now - previous, 100)) / 1000
      previous = now
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (!touching && now >= waitUntil && max > 0 && !isBusy()) {
        if (atEnd) {
          atEnd = false
          window.scrollTo(0, 0)
          wait(REST_MS)
        } else {
          carry += PIXELS_PER_SECOND * speed * elapsed
          const delta = Math.floor(carry)
          carry -= delta
          if (delta > 0) window.scrollBy(0, delta)
          if (window.scrollY >= max - 1) {
            atEnd = true
            wait(REST_MS)
          }
        }
      }
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)

    const pause = () => {
      atEnd = false
      wait(RESUME_DELAY_MS)
    }
    const touch = () => {
      touching = true
    }
    const release = () => {
      touching = false
      pause()
    }
    const move = (event: MouseEvent) => {
      // Scrolling also sends this event for a mouse that stands still.
      if (event.movementX || event.movementY) pause()
    }

    const controller = new AbortController()
    const options = { passive: true, signal: controller.signal }
    window.addEventListener('touchstart', touch, options)
    window.addEventListener('touchend', release, options)
    window.addEventListener('touchcancel', release, options)
    window.addEventListener('wheel', pause, options)
    window.addEventListener('keydown', pause, options)
    window.addEventListener('mousemove', move, options)
    return () => {
      cancelAnimationFrame(frame)
      controller.abort()
    }
  }, [enabled, speed, page])
}
