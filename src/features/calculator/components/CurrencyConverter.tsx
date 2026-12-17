import SwapVertIcon from '@mui/icons-material/SwapVert'
import dayjs from 'dayjs'
import { useState } from 'react'
import { AppButton } from '@/components/common/AppButton'
import { AppSelect } from '@/components/common/AppSelect'
import { EXCHANGE_RATES_DATE, exchangeRates } from '@/data/exchangeRates'
import type { ExchangeRate } from '@/data/exchangeRates'
import { converterStyles as styles } from '@/theme/styles'
import { parseNumber } from '../calculations'
import { MAX_AMOUNT } from '../limits'
import { CalculatorPanel } from './CalculatorPanel'
import { NumberField } from './NumberField'

const [rupee, dollar] = exchangeRates
const options = exchangeRates.map(({ code, name }) => ({ value: code, label: `${code} · ${name}` }))
const find = (code: string) => exchangeRates.find((rate) => rate.code === code) ?? rupee
const convert = (amount: number, from: ExchangeRate, to: ExchangeRate) => (amount * from.inr) / to.inr
const format = (value: number, code: string) =>
  `${value.toLocaleString('en-IN', { maximumFractionDigits: value < 1 ? 4 : 2 })} ${code}`

/** Converts an amount between the rupee and other currencies at the sample reference rates. */
export function CurrencyConverter() {
  const [amountText, setAmountText] = useState('1')
  const [fromCode, setFromCode] = useState(dollar.code)
  const [toCode, setToCode] = useState(rupee.code)

  const from = find(fromCode)
  const to = find(toCode)
  const amount = parseNumber(amountText, 0, MAX_AMOUNT)
  const swap = () => {
    setFromCode(to.code)
    setToCode(from.code)
  }

  return (
    <CalculatorPanel
      title="Currency Conversion"
      resultLabel={`${to.name} (${to.code})`}
      result={amount === undefined ? undefined : format(convert(amount, from, to), to.code)}
      details={exchangeRates
        .filter((rate) => rate !== rupee)
        .map((rate) => ({ label: `1 ${rate.code}`, value: format(rate.inr, rupee.code) }))}
      note={`Reference rates of ${dayjs(EXCHANGE_RATES_DATE).format('DD MMM YYYY')}. Banks and exchangers add their own margin.`}
    >
      <NumberField label="Amount" value={amountText} onChange={setAmountText} min={0} max={MAX_AMOUNT} />
      <AppSelect label="From" value={from.code} options={options} onChange={setFromCode} />
      <AppSelect label="To" value={to.code} options={options} onChange={setToCode} />
      <AppButton variant="outlined" startIcon={<SwapVertIcon />} onClick={swap} sx={styles.swap}>
        Swap currencies
      </AppButton>
    </CalculatorPanel>
  )
}
