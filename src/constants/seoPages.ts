/**
 * The main app's pages, by their address pattern, for SEO meta data. A pattern's `:name` parts vary per address; its
 * meta data can use them as placeholders, e.g. "{state} {category} Prices Today", filled in on each page.
 * `/states/:state/:category/:subcategory` is the state page with one sub category chosen.
 * Keep in step with the main app's routes (src/routes/AppRoutes.tsx).
 * The keys are saved with each entry (tbl_seo_meta.page_key): add new ones, but do not rename existing ones.
 */

export type SeoPlaceholder = 'site' | 'date' | 'state' | 'city' | 'category' | 'subcategory'

export interface SeoPage {
  /** As the admin panel names it. */
  label: string
  pattern: string
  /** Placeholders its meta data may use. */
  placeholders: SeoPlaceholder[]
  /** Pages that only matter to the visitor, such as their saved items, are kept out of search results. */
  defaultNoIndex?: boolean
}

export const seoPages = {
  home: { label: 'Home', pattern: '/', placeholders: ['site', 'date'] },
  states: { label: 'State Wise Prices', pattern: '/states', placeholders: ['site', 'date'] },
  stateRates: {
    label: 'Prices of a category in a state',
    pattern: '/states/:state/:category',
    placeholders: ['site', 'date', 'state', 'category'],
  },
  stateItemRates: {
    label: 'Prices of a sub category in a state',
    pattern: '/states/:state/:category/:subcategory',
    placeholders: ['site', 'date', 'state', 'category', 'subcategory'],
  },
  cities: { label: 'City Wise Prices', pattern: '/cities', placeholders: ['site', 'date'] },
  cityRates: {
    label: 'Prices of a category in a city',
    pattern: '/cities/:city/:category',
    placeholders: ['site', 'date', 'city', 'state', 'category'],
  },
  trendsAll: { label: 'Trends', pattern: '/trends', placeholders: ['site', 'date'] },
  trends: { label: 'Trends of a category', pattern: '/trends/:category', placeholders: ['site', 'date', 'category'] },
  search: { label: 'Search and live data', pattern: '/search', placeholders: ['site', 'date'] },
  categoryFeed: {
    label: 'Live data of a category',
    pattern: '/search/:category',
    placeholders: ['site', 'date', 'category'],
  },
  emiCalculator: { label: 'EMI Calculator', pattern: '/emi-calculator', placeholders: ['site'] },
  gstCalculator: { label: 'GST Calculator', pattern: '/gst-calculator', placeholders: ['site'] },
  favourites: { label: 'Favourites', pattern: '/favourites', placeholders: ['site'], defaultNoIndex: true },
} as const satisfies Record<string, SeoPage>

export type SeoPageKey = keyof typeof seoPages

export const seoPageKeys = Object.keys(seoPages) as SeoPageKey[]

export const isSeoPageKey = (key: string): key is SeoPageKey => Object.hasOwn(seoPages, key)

/** What each placeholder becomes on a page, shown beside it in the form. */
export const placeholderHints: Record<SeoPlaceholder, string> = {
  site: 'infonow',
  date: "the prices' day, e.g. 9 Dec 2026",
  state: 'the state, e.g. Telangana',
  city: 'the city, e.g. Hyderabad',
  category: 'the category, e.g. Fuel & Gas',
  subcategory: 'the sub category, e.g. Petrol',
}

/**
 * Search engines show about this much; longer text is cut off with "…". Counted in characters, as a guide: the real
 * limit is the width in pixels.
 */
export const SEO_LENGTH = {
  titleIdeal: 60,
  /** As typed, placeholders included: the most the database holds. */
  title: 110,
  descriptionIdeal: 160,
  description: 300,
  keywords: 255,
  url: 500,
} as const
