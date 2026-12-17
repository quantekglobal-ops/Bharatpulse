import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLoader } from '@/components/common/AppLoader'
import { routes } from '@/constants/routes'
import { GuestRoute, ProtectedRoute } from './ProtectedRoute'

// Each loads when first needed, so the login screen does not wait for the admin frame.
const AdminLayout = lazy(() => import('@/layouts/AdminLayout').then((module) => ({ default: module.AdminLayout })))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const DashboardPage = lazy(() => import('@/pages/DashboardPage'))
const UsersPage = lazy(() => import('@/pages/UsersPage'))
const CategoriesPage = lazy(() => import('@/pages/CategoriesPage'))
const SubCategoriesPage = lazy(() => import('@/pages/SubCategoriesPage'))
const StatesPage = lazy(() => import('@/pages/StatesPage'))
const CitiesPage = lazy(() => import('@/pages/CitiesPage'))
const PricesPage = lazy(() => import('@/pages/PricesPage'))
const NewsPage = lazy(() => import('@/pages/NewsPage'))
const AdsPage = lazy(() => import('@/pages/AdsPage'))
const SeoPage = lazy(() => import('@/pages/SeoPage'))

export function AppRoutes() {
  return (
    <Suspense fallback={<AppLoader fullScreen />}>
      <Routes>
        <Route element={<GuestRoute />}>
          <Route path={routes.login} element={<LoginPage />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path={routes.dashboard} element={<DashboardPage />} />
            <Route path={routes.users} element={<UsersPage />} />
            <Route path={routes.categories} element={<CategoriesPage />} />
            <Route path={routes.subCategories} element={<SubCategoriesPage />} />
            <Route path={routes.states} element={<StatesPage />} />
            <Route path={routes.cities} element={<CitiesPage />} />
            <Route path={routes.prices} element={<PricesPage />} />
            <Route path={routes.news} element={<NewsPage />} />
            <Route path={routes.ads} element={<AdsPage />} />
            <Route path={routes.seo} element={<SeoPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to={routes.dashboard} replace />} />
      </Routes>
    </Suspense>
  )
}
