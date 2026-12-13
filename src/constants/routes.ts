import type { City, RateCategory, State } from '@/interfaces/rates'

export const routes = {
  home: '/',
  states: '/states',
  cities: '/cities',
  trends: '/trends',
  search: '/search',
  favourites: '/favourites',
  calculator: '/calculator',
  statesFor: (category: string) => `/states?category=${category}`,
  stateRates: (stateId: string, category: string) => `/states/${stateId}/${category}`,
  cityRates: (cityId: string, category: string) => `/cities/${cityId}/${category}`,
  searchCategory: (category: string) => `/search/${category}`,
  trend: (category: string) => `/trends/${category}`,
}


export const landingPath = ({ slug, landing }: RateCategory) =>
  landing === 'states' ? routes.statesFor(slug) : routes.trend(slug)

/** A category's prices in a city, or in a whole state if no city is given. */
export const categoryDetailPath = (
  { slug, scope }: RateCategory,
  state: State,
  city?: City,
) => {
  if (scope === 'national') return routes.trend(slug)
  return city ? routes.cityRates(city.id, slug) : routes.stateRates(state.id, slug)
}
