import { useState } from 'react'
import { formatIndianNumber } from '@/utils/format'
import { calculateEmi, parseNumber } from '../calculations'
import { MAX_AMOUNT, MAX_LOAN_YEARS, MAX_RATE } from '../limits'
import { CalculatorPanel } from './CalculatorPanel'
import { ChoiceChips } from './ChoiceChips'
import { NumberField } from './NumberField'

type TenureUnit = 'years' | 'months'

export function EmiCalculator() {
  const [loanText, setLoanText] = useState('500000')
  const [rateText, setRateText] = useState('9')
  const [tenureText, setTenureText] = useState('5')
  const [tenureUnit, setTenureUnit] = useState<TenureUnit>('years')

  const monthsPerUnit = tenureUnit === 'years' ? 12 : 1
  const maxTenure = (MAX_LOAN_YEARS * 12) / monthsPerUnit
  const loan = parseNumber(loanText, 1, MAX_AMOUNT)
  const rate = parseNumber(rateText, 0, MAX_RATE)
  const tenure = parseNumber(tenureText, 1, maxTenure)
  // Payments are monthly, so 2.5 years is 30 of them.
  const months = tenure === undefined ? undefined : Math.round(tenure * monthsPerUnit)
  const result =
    loan !== undefined && rate !== undefined && months !== undefined ? calculateEmi(loan, rate, months) : undefined
  const rupees = (value?: number) => (value === undefined ? '—' : `₹${formatIndianNumber(Math.round(value))}`)

  return (
    <CalculatorPanel
      title="EMI Calculator"
      resultLabel="Monthly EMI"
      result={result && rupees(result.emi)}
      details={[
        { label: 'Loan amount', value: rupees(loan) },
        { label: 'Number of payments', value: months === undefined ? '—' : String(months) },
        { label: 'Total interest', value: rupees(result?.interest) },
        { label: 'Total payment', value: rupees(result?.total) },
      ]}
      note="Amounts are rounded. Your bank may add fees or use a slightly different method."
    >
      <NumberField label="Loan amount" value={loanText} onChange={setLoanText} min={1} max={MAX_AMOUNT} prefix="₹" />
      <NumberField
        label="Interest rate per year"
        value={rateText}
        onChange={setRateText}
        min={0}
        max={MAX_RATE}
        suffix="%"
      />
      <NumberField
        label="Loan period"
        value={tenureText}
        onChange={setTenureText}
        min={1}
        max={maxTenure}
        suffix={tenureUnit === 'years' ? 'Years' : 'Months'}
      />
      <ChoiceChips
        label="Loan period in"
        value={tenureUnit}
        options={[
          { value: 'years', label: 'Years' },
          { value: 'months', label: 'Months' },
        ]}
        onChange={setTenureUnit}
      />
    </CalculatorPanel>
  )
}
