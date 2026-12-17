/** Longest values the forms accept. The API should allow at least these. */
export const MAX_LENGTH = {
  name: 60,
  slug: 80,
  icon: 60,
  description: 200,
  email: 254,
  phone: 20,
  unit: 20,
  headline: 150,
  summary: 500,
  source: 80,
  url: 500,
  adTitle: 150,
  adBadge: 40,
  adSubtitle: 200,
  alt: 255,
} as const

/** The highest price the Price form accepts, in rupees: enough for land and flats. */
export const MAX_PRICE = 1_000_000_000

/** The largest banner the Ads form accepts. Banners are shown small: compress bigger ones first. */
export const MAX_AD_IMAGE_BYTES = 1024 * 1024

/** Banner files the Ads form accepts. SVG is left out: an uploaded one could carry scripts. */
export const AD_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'] as const
