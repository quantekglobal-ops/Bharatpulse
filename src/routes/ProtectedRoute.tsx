import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { routes } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'

/** Screens for signed-in admins. Others go to the login screen, which brings them back afterwards. */
export function ProtectedRoute() {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to={routes.login} replace state={{ from: location.pathname }} />
  return <Outlet />
}

/** Screens only for signed-out visitors, such as the login screen. */
export function GuestRoute() {
  const { user } = useAuth()
  if (user) return <Navigate to={routes.dashboard} replace />
  return <Outlet />
}
