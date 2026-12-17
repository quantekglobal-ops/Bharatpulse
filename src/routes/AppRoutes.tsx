import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { routes } from '@/constants/routes'
import { MainLayout } from '@/layouts/MainLayout'
import { CalculatorRedirect } from './CalculatorRedirect'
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
const SettingsPage = lazy(() => import('@/pages/SettingsPage'))
const DisclaimerPage = lazy(() => import('@/pages/DisclaimerPage'))
const PrivacyPolicyPage = lazy(() => import('@/pages/PrivacyPolicyPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={routes.home} element={<HomePage />} />
        <Route path={routes.states} element={<StatesPage />} />
        {/* The item is part of the address: /states/telangana/fuel-prices/diesel. */}
        <Route path="/states/:stateId/:category/:item?" element={<StateRatesPage />} />
        <Route path={routes.cities} element={<CitiesPage />} />
        <Route path="/cities/:cityId/:category" element={<CityRatesPage />} />
        <Route path="/trends/:category?" element={<TrendsPage />} />
        <Route path={routes.emiCalculator} element={<CalculatorPage kind="emi" />} />
        <Route path={routes.gstCalculator} element={<CalculatorPage kind="gst" />} />
        <Route path={routes.settings} element={<SettingsPage />} />
        <Route path={routes.disclaimer} element={<DisclaimerPage />} />
        <Route path={routes.privacyPolicy} element={<PrivacyPolicyPage />} />
        <Route path={routes.contact} element={<ContactPage />} />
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
        {/* Old addresses: Calculator is now the EMI and GST calculators, and Central Govt Jobs and State Govt Jobs
            are now one jobs category beside a schemes category. */}
        <Route path="/calculator" element={<CalculatorRedirect />} />
        <Route path="/search/central-govt-jobs" element={<Navigate to={routes.searchCategory('govt-jobs')} replace />} />
        <Route path="/search/state-govt-jobs" element={<Navigate to={routes.searchCategory('govt-jobs')} replace />} />
        <Route path="/search/govt-schemes-exams" element={<Navigate to={routes.searchCategory('govt-schemes')} replace />} />
        {/* Top 100 Stocks was removed; Stock Market is the nearest. */}
        <Route path="/search/top-100-stocks" element={<Navigate to={routes.searchCategory('stock-market')} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
