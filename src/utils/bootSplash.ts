/**
 * The logo boot screen in index.html. It shows from the first paint; the app fades it out once the first page
 * is ready, keeping it up for a moment at least so it does not just flicker on a fast load.
 */

const SPLASH_ID = 'boot-splash'

/**
 * Time since the page started loading, after which the splash may go: long enough for the logo to build itself
 * and "Tap to Know" to appear (its animation in index.html ends at about 4.2 s).
 */
const MIN_VISIBLE_MS = 4200
const REDUCED_MOTION_MIN_MS = 1200

/** Matches the transition in index.html. */
const FADE_MS = 400

let hiding = false

/** Fades the boot screen out. `immediately` skips the minimum time, e.g. to show an error. */
export function hideBootSplash({ immediately = false } = {}) {
  if (hiding) return
  hiding = true
  const splash = document.getElementById(SPLASH_ID)
  if (!splash) return
  // With reduced motion the logo shows complete at once, so there is nothing to wait for.
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const minimum = reducedMotion ? REDUCED_MOTION_MIN_MS : MIN_VISIBLE_MS
  const wait = immediately ? 0 : Math.max(0, minimum - performance.now())
  window.setTimeout(() => {
    splash.classList.add('boot-splash--done')
    window.setTimeout(() => splash.remove(), FADE_MS)
  }, wait)
}
