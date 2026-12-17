import { useEffect } from 'react'
import { hideBootSplash } from '@/utils/bootSplash'

/**
 * Put beside the page in a Suspense boundary: it mounts only once the page's code has loaded,
 * and then lets the logo boot screen fade out.
 */
export function BootSplashRelease() {
  useEffect(() => hideBootSplash(), [])
  return null
}
