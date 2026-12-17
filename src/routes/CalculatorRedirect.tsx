import { Navigate, useSearchParams } from 'react-router-dom'
import { routes } from '@/constants/routes'

/** The old Calculator screen, whose tabs are now the EMI and GST calculators and Loans & Forex › Conversion. */
export function CalculatorRedirect() {
  const [params] = useSearchParams()
  const type = params.get('type')
  const to =
    type === 'gst'
      ? routes.gstCalculator
      : type === 'conversion'
        ? routes.searchCategory('loans-forex')
        : routes.emiCalculator
  return <Navigate to={to} replace />
}
