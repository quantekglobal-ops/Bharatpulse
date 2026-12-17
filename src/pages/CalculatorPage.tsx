import CalculateIcon from '@mui/icons-material/Calculate'
import PercentIcon from '@mui/icons-material/Percent'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { routes } from '@/constants/routes'
import { EmiCalculator } from '@/features/calculator/components/EmiCalculator'
import { GstCalculator } from '@/features/calculator/components/GstCalculator'

const calculators = {
  emi: {
    title: 'EMI Calculator',
    subtitle: 'Monthly instalment, interest and total payable on a loan',
    Icon: CalculateIcon,
    Calculator: EmiCalculator,
  },
  gst: {
    title: 'GST Calculator',
    subtitle: 'Add GST to a price, or take it out',
    Icon: PercentIcon,
    Calculator: GstCalculator,
  },
} as const

export type CalculatorKind = keyof typeof calculators

interface CalculatorPageProps {
  kind: CalculatorKind
}

/** One calculator, opened from its own Home category. */
export default function CalculatorPage({ kind }: CalculatorPageProps) {
  const { title, subtitle, Icon, Calculator } = calculators[kind]

  return (
    <>
      <PageHeader title={title} subtitle={subtitle} Decoration={Icon} backTo={routes.home} />
      <PageContainer>
        <Calculator />
      </PageContainer>
    </>
  )
}
