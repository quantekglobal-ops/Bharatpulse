import { createSearchParams, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { routes } from '@/constants/routes'

type SearchScope = 'category' | 'all'

interface SearchState {
  /** Category page the search was widened from. */
  from?: string
  /** Set when the search box moved here from another page and should keep the focus. */
  focusSearch?: boolean
}

const toSearch = (query: string) => (query ? `?${createSearchParams({ q: query })}` : '')

/**
 * Drives the search box from the URL.
 * Search pages filter in place; typing on any other page opens them.
 * The scope switch moves the query between one category and all of them.
 */
export function useSearchNavigation() {
  const location = useLocation()
  const { pathname } = location
  const state = location.state as SearchState | null
  const [params] = useSearchParams()
  const navigate = useNavigate()

  const query = params.get('q') ?? ''
  const isAllPage = pathname === routes.search
  const isCategoryPage = pathname.startsWith(routes.searchCategory(''))
  const originCategory = isAllPage ? state?.from : undefined

  let scope: SearchScope | undefined
  if (isCategoryPage) scope = 'category'
  else if (originCategory) scope = 'all'

  const openAll = (value: string, from?: string) =>
    navigate(
      { pathname: routes.search, search: toSearch(value) },
      { state: { from, focusSearch: true } satisfies SearchState },
    )

  const setQuery = (value: string) => {
    if (isAllPage || isCategoryPage) {
      navigate({ pathname, search: toSearch(value) }, { replace: true, state })
    } else {
      openAll(value)
    }
  }

  const toggleScope = () => {
    if (isCategoryPage) openAll(query, pathname)
    else if (originCategory) navigate({ pathname: originCategory, search: toSearch(query) })
  }

  return { query, scope, keepsFocus: state?.focusSearch === true, setQuery, toggleScope }
}
