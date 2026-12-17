import { Link } from 'react-router-dom'

/** Web addresses open in a new tab; routes of the app open in place. */
export const isExternal = (to: string) => /^https?:\/\//.test(to)

/**
 * Props that make a MUI clickable (CardActionArea, ButtonBase) lead to an ad's target. Paid links to other sites
 * are marked rel="sponsored", as search engines ask.
 */
export const adLinkProps = (to: string) =>
  isExternal(to)
    ? ({ component: 'a', href: to, target: '_blank', rel: 'sponsored noopener noreferrer' } as const)
    : ({ component: Link, to } as const)
