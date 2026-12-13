/** Shape of public/data/app-data.json. List order is display order. */
export interface AppData {
  categories: CategoryData[]
  subCategories: SubCategoryData[]
  states: StateData[]
  cities: CityData[]
  sponsoredAds: SponsoredAd[]
  /** Banners under the date on the Home page, sliding one at a time. Leave out or empty for none. */
  imageAds?: ImageAd[]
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

export interface SponsoredAd {
  id: string
  badge: string
  title: string
  subtitle: string
  /** Category opened by the ad. */
  categoryId: string
}

export interface ImageAd {
  id: string
  /** A file in public/, such as ads/gold-banner.svg, or a full https address. */
  image: string
  /** Simpler image for phones, in the same form as `image`. Optional. */
  mobileImage?: string
  /** What the image says, for screen readers. */
  alt: string
  /** Category opened by the ad. */
  categoryId: string
}
