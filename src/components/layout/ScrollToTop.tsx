import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    // Keep the braces: newer browsers return a Promise from scrollTo(), and an
    // effect must not return anything except a cleanup function.
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
