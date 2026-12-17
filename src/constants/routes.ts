import type { City, RateCategory, State } from '@/interfaces/rates'

export const routes = {
  home: '/',
  states: '/states',
  cities: '/cities',
  trends: '/trends',
  search: '/search',
  favourites: '/favourites',
  emiCalculator: '/emi-calculator',
  gstCalculator: '/gst-calculator',
  settings: '/settings',
  disclaimer: '/disclaimer',
  privacyPolicy: '/privacy-policy',
  contact: '/contact-us',
  statesFor: (category: string) => `/states?category=${category}`,
  /** With an item, e.g. /states/telangana/fuel-prices/diesel; without, the category's first item. */
  stateRates: (stateId: string, category: string, item?: string) =>
    item ? `/states/${stateId}/${category}/${item}` : `/states/${stateId}/${category}`,
  cityRates: (cityId: string, category: string) => `/cities/${cityId}/${category}`,
  searchCategory: (category: string) => `/search/${category}`,
  trend: (category: string) => `/trends/${category}`,
}


/** Where a price category opens: its prices in the user's state, or its trend. */
export const landingPath = ({ slug, landing }: RateCategory, stateId: string) =>
  landing === 'states' ? routes.stateRates(stateId, slug) : routes.trend(slug)

/** A category's prices in a city, or in a whole state if no city is given. */
export const categoryDetailPath = (
  { slug, scope }: RateCategory,
  state: State,
  city?: City,
) => {
  if (scope === 'national') return routes.trend(slug)
  return city ? routes.cityRates(city.id, slug) : routes.stateRates(state.id, slug)
}
