import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import CalculateIcon from '@mui/icons-material/Calculate'
import PercentIcon from '@mui/icons-material/Percent'
import SyncAltIcon from '@mui/icons-material/SyncAlt'
import { useSearchParams } from 'react-router-dom'
import { AppTabs } from '@/components/common/AppTabs'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { routes } from '@/constants/routes'
import { EmiCalculator } from '@/features/calculator/components/EmiCalculator'
import { GstCalculator } from '@/features/calculator/components/GstCalculator'
import { UnitConverter } from '@/features/calculator/components/UnitConverter'

const calculators = [
  { value: 'gst', label: 'GST', Icon: PercentIcon, Calculator: GstCalculator },
  { value: 'emi', label: 'EMI', Icon: AccountBalanceIcon, Calculator: EmiCalculator },
  { value: 'conversion', label: 'Conversion', Icon: SyncAltIcon, Calculator: UnitConverter },
] as const

/** GST, EMI and unit conversion calculators, one per tab. */
export default function CalculatorPage() {
  const [params, setParams] = useSearchParams()
  const { value, Calculator } = calculators.find((item) => item.value === params.get('type')) ?? calculators[0]

  return (
    <>
      <PageHeader
        title="Calculator"
        subtitle="GST, EMI and unit conversion"
        Decoration={CalculateIcon}
        backTo={routes.home}
      />
      <PageContainer>
        <AppTabs
          label="Calculator"
          value={value}
          options={calculators.map(({ value: type, label, Icon }) => ({ value: type, label, Icon }))}
          onChange={(type) => setParams({ type }, { replace: true })}
        />
        <Calculator />
      </PageContainer>
    </>
  )
}
