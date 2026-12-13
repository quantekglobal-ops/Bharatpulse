import { Navigate, useLocation, useParams } from 'react-router-dom'
import { routes } from '@/constants/routes'

/** Sends links to the old /feed addresses to /search. */
export function FeedRedirect() {
  const { category } = useParams()
  const { search } = useLocation()
  const pathname = category ? routes.searchCategory(category) : routes.search
  return <Navigate to={{ pathname, search }} replace />
}
