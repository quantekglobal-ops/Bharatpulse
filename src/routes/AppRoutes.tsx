import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { routes } from '@/constants/routes'
import { MainLayout } from '@/layouts/MainLayout'
import { FeedRedirect } from './FeedRedirect'

const FeedLayout = lazy(() => import('@/layouts/FeedLayout'))
const HomePage = lazy(() => import('@/pages/HomePage'))
const StatesPage = lazy(() => import('@/pages/StatesPage'))
const StateRatesPage = lazy(() => import('@/pages/StateRatesPage'))
const CitiesPage = lazy(() => import('@/pages/CitiesPage'))
const CityRatesPage = lazy(() => import('@/pages/CityRatesPage'))
const TrendsPage = lazy(() => import('@/pages/TrendsPage'))
const LiveFeedPage = lazy(() => import('@/pages/LiveFeedPage'))
const LiveCategoryPage = lazy(() => import('@/pages/LiveCategoryPage'))
const SavedPage = lazy(() => import('@/pages/SavedPage'))
const CalculatorPage = lazy(() => import('@/pages/CalculatorPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={routes.home} element={<HomePage />} />
        <Route path={routes.states} element={<StatesPage />} />
        <Route path="/states/:stateId/:category" element={<StateRatesPage />} />
        <Route path={routes.cities} element={<CitiesPage />} />
        <Route path="/cities/:cityId/:category" element={<CityRatesPage />} />
        <Route path="/trends/:category?" element={<TrendsPage />} />
        <Route path={routes.calculator} element={<CalculatorPage />} />
        <Route element={<FeedLayout />}>
          <Route path={routes.search} element={<LiveFeedPage />} />
          <Route path="/search/:category" element={<LiveCategoryPage />} />
          <Route path={routes.favourites} element={<SavedPage />} />
        </Route>
        <Route path="/feed/:category?" element={<FeedRedirect />} />
        {/* The old address of Favourites. */}
        <Route path="/saved" element={<Navigate to={routes.favourites} replace />} />
        {/* LPG & Gas is now part of Fuel & Gas. */}
        <Route path="/search/lpg-gas" element={<Navigate to={routes.searchCategory('fuel-prices')} replace />} />
        {/* Govt Schemes & Exams is now Central Govt Jobs and State Govt Jobs. */}
        <Route path="/search/govt-schemes-exams" element={<Navigate to={routes.searchCategory('central-govt-jobs')} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
