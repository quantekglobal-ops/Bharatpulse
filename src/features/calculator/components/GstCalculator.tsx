import { useState } from 'react'
import { formatIndianNumber } from '@/utils/format'
import { calculateGst, parseNumber } from '../calculations'
import type { GstMode } from '../calculations'
import { MAX_AMOUNT, MAX_RATE } from '../limits'
import { CalculatorPanel } from './CalculatorPanel'
import { ChoiceChips } from './ChoiceChips'
import { NumberField } from './NumberField'

/** Shortcuts; any other rate can be typed. */
const COMMON_RATES = ['3', '5', '18', '40']

export function GstCalculator() {
  const [amountText, setAmountText] = useState('1000')
  const [rateText, setRateText] = useState('18')
  const [mode, setMode] = useState<GstMode>('add')

  const amount = parseNumber(amountText, 0, MAX_AMOUNT)
  const rate = parseNumber(rateText, 0, MAX_RATE)
  const result = amount !== undefined && rate !== undefined ? calculateGst(amount, rate, mode) : undefined
  const rupees = (value?: number) => (value === undefined ? '—' : `₹${formatIndianNumber(value)}`)
  const half = result && result.gst / 2

  return (
    <CalculatorPanel
      title="GST Calculator"
      resultLabel={mode === 'add' ? 'Total with GST' : 'Price without GST'}
      result={result && rupees(mode === 'add' ? result.total : result.net)}
      details={[
        mode === 'add'
          ? { label: 'Price without GST', value: rupees(result?.net) }
          : { label: 'Total with GST', value: rupees(result?.total) },
        { label: 'GST amount', value: rupees(result?.gst) },
        { label: 'CGST', value: rupees(half) },
        { label: 'SGST', value: rupees(half) },
      ]}
      note="For sales between states, the full GST amount is charged as IGST."
    >
      <ChoiceChips
        label="Type of calculation"
        value={mode}
        options={[
          { value: 'add', label: 'Add GST' },
          { value: 'remove', label: 'Remove GST' },
        ]}
        onChange={setMode}
      />
      <NumberField label="Amount" value={amountText} onChange={setAmountText} min={0} max={MAX_AMOUNT} prefix="₹" />
      <NumberField label="GST rate" value={rateText} onChange={setRateText} min={0} max={MAX_RATE} suffix="%" />
      <ChoiceChips
        label="Common GST rates"
        value={rateText}
        options={COMMON_RATES.map((value) => ({ value, label: `${value}%` }))}
        onChange={setRateText}
      />
    </CalculatorPanel>
  )
}
