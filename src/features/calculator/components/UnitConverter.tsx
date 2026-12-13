import SwapVertIcon from '@mui/icons-material/SwapVert'
import { useState } from 'react'
import { AppButton } from '@/components/common/AppButton'
import { AppSelect } from '@/components/common/AppSelect'
import { parseNumber } from '../calculations'
import { MAX_AMOUNT } from '../limits'
import { convert, unitGroups } from '../units'
import { CalculatorPanel } from './CalculatorPanel'
import { NumberField } from './NumberField'

const format = (value: number) => value.toLocaleString('en-IN', { maximumSignificantDigits: 10 })

export function UnitConverter() {
  const [group, setGroup] = useState(unitGroups[0])
  const [valueText, setValueText] = useState('1')
  const [fromId, setFromId] = useState(group.units[0].id)
  const [toId, setToId] = useState(group.units[1].id)

  const from = group.units.find(({ id }) => id === fromId) ?? group.units[0]
  const to = group.units.find(({ id }) => id === toId) ?? group.units[1]
  const min = group.allowsNegative ? -MAX_AMOUNT : 0
  const value = parseNumber(valueText, min, MAX_AMOUNT)
  const unitOptions = group.units.map(({ id, name }) => ({ value: id, label: name }))

  const openGroup = (groupId: string) => {
    const next = unitGroups.find(({ id }) => id === groupId) ?? unitGroups[0]
    setGroup(next)
    setFromId(next.units[0].id)
    setToId(next.units[1].id)
  }
  const swap = () => {
    setFromId(to.id)
    setToId(from.id)
  }

  return (
    <CalculatorPanel
      title="Unit Conversion"
      resultLabel={to.name}
      result={value === undefined ? undefined : format(convert(value, from, to))}
      details={group.units
        .filter((unit) => unit !== to)
        .map((unit) => ({
          label: unit.name,
          value: value === undefined ? '—' : format(convert(value, from, unit)),
        }))}
    >
      <AppSelect
        label="What to convert"
        value={group.id}
        options={unitGroups.map(({ id, name }) => ({ value: id, label: name }))}
        onChange={openGroup}
      />
      <NumberField label="Value" value={valueText} onChange={setValueText} min={min} max={MAX_AMOUNT} />
      <AppSelect label="From" value={from.id} options={unitOptions} onChange={setFromId} />
      <AppSelect label="To" value={to.id} options={unitOptions} onChange={setToId} />
      <AppButton variant="outlined" startIcon={<SwapVertIcon />} onClick={swap} sx={{ alignSelf: 'flex-start', maxWidth: '100%', whiteSpace: 'normal' }}>
        Swap units
      </AppButton>
    </CalculatorPanel>
  )
}
