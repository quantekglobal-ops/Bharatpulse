/**
 * Every place on a screen that can show ads. An ad names the positions it appears in, so one ad can run on several
 * screens. Each position shows one kind of ad:
 * - image: banner pictures that slide in one at a time.
 * - sponsored: text cards (badge, title, subtitle) scrolling in a "Partner Offers & Alerts" strip.
 * The admin panel and the database (tbl_ad_positions) use the same keys: add a position to all three.
 */
export type AdType = 'image' | 'sponsored'

export interface AdPosition {
  type: AdType
  /** Where it is, as the admin panel shows it. */
  label: string
  /** Image positions only: across the whole page, which needs taller banners, instead of in a column. */
  wide?: boolean
}

export const adPositions = {
  'home-banner': { type: 'image', label: 'Home: beside the date' },
  'home-strip': { type: 'sponsored', label: 'Home: after the second row of category tiles' },
  'cities-banner': { type: 'image', label: 'City Wise Prices: under the place', wide: true },
  'state-prices-banner': { type: 'image', label: 'State prices of a category: under the place', wide: true },
  'city-prices-banner': { type: 'image', label: 'City prices of a category: at the top', wide: true },
  'trends-banner': { type: 'image', label: 'Trends: at the top', wide: true },
  'search-strip': { type: 'sponsored', label: 'Search: under the categories' },
  'category-feed-strip': { type: 'sponsored', label: 'Live data of a category: at the top' },
} as const satisfies Record<string, AdPosition>

export type AdPositionKey = keyof typeof adPositions

export const isAdPosition = (key: string): key is AdPositionKey => Object.hasOwn(adPositions, key)
