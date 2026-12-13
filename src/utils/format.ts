import type { ColumnKind } from '@/types/category'

/** 130490 -> "1,30,490" */
export function formatIndianNumber(value: number): string {
  return value.toLocaleString('en-IN', {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  })
}

export function formatValue(raw: string, kind: ColumnKind = 'text'): string {
  if (!raw) return '—'
  if (kind !== 'rupee' && kind !== 'number') return raw
  const value = Number(raw)
  if (Number.isNaN(value)) return raw
  return `${kind === 'rupee' ? '₹' : ''}${formatIndianNumber(value)}`
}

export type Trend = 'up' | 'down' | 'flat'

export function getTrend(raw: string): Trend {
  const value = parseFloat(raw)
  if (value > 0) return 'up'
  return value < 0 ? 'down' : 'flat'
}

/** "₹103.47 / L"; index values have no unit and no rupee sign. */
export function formatPrice(price: number, unit: string): string {
  return unit ? `₹${formatIndianNumber(price)} / ${unit}` : formatIndianNumber(price)
}
