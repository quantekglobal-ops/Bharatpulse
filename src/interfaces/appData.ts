/** Shape of public/data/app-data.json. List order is display order. */
export interface AppData {
  categories: CategoryData[]
  subCategories: SubCategoryData[]
  states: StateData[]
  cities: CityData[]
  /** Image and sponsored ads, each shown in the positions it names. List order is display order. */
  ads: Ad[]
}

export interface CategoryData {
  id: string
  name: string
  /** Small text on the Home tile in place of the number of items. */
  caption?: string
  /** A key of categoryIcons. */
  icon: string
  /** A key of tones. */
  color: string
  showOnHome: boolean
  /** Listed under the popular links on Live Data. */
  isPopular: boolean
  /** null: not on Live Data. */
  liveData: { title: string; subtitle: string } | null
  /** null: no state, city or trend screens. */
  prices: {
    title: string
    shortTitle: string
    icon: string
    color: string
    /** `national` rates are the same everywhere, so they have no state or city pages. */
    scope: 'local' | 'national'
    /** Screen opened from the Home page. */
    landing: 'states' | 'trends'
  } | null
}

export interface SubCategoryData {
  id: string
  categoryId: string
  name: string
  /** Live Data filter chip: the row value or column it selects. null: no chip. */
  liveFilter: string | null
  /** Items on the price screens. */
  items: ItemData[]
}

export interface ItemData {
  id: string
  name: string
  unit: string
  /** Price shown by the sample data for items it does not know. */
  samplePrice?: number
}

export interface StateData {
  id: string
  name: string
}

export interface CityData {
  id: string
  /** A state's first city is its reference city. */
  stateId: string
  name: string
  latitude?: number
  longitude?: number
}

interface AdBase {
  id: string
  /** Keys of adPositions: where the ad appears. Positions of the other kind of ad are skipped. */
  positions: string[]
  /** Category the ad opens. */
  categoryId?: string
  /** Or a web page, opened in a new tab. Used when there is no categoryId. */
  url?: string
  /** First and last day to show it, as YYYY-MM-DD. Leave out to show it from now on, or until removed. */
  startDate?: string
  endDate?: string
}

/** Text card in the Partner Offers & Alerts strip. */
export interface SponsoredAd extends AdBase {
  type: 'sponsored'
  badge: string
  title: string
  subtitle: string
}

/** Banner picture. */
export interface ImageAd extends AdBase {
  type: 'image'
  /** A file in public/, such as ads/gold-banner.svg, or a full https address of an uploaded image. */
  image: string
  /** Simpler image for phones, in the same form as `image`. Optional. */
  mobileImage?: string
  /** What the image says, for screen readers. */
  alt: string
}

export type Ad = SponsoredAd | ImageAd
