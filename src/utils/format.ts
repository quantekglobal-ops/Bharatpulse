const dateFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' })

/** "1 Dec 2026", from an ISO time. */
export const formatDate = (iso: string) => dateFormat.format(new Date(iso))

/** Today on this device, as YYYY-MM-DD. */
export function todayISO(): string {
  const now = new Date()
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

/** "9 Dec 2026", from a YYYY-MM-DD day. Read as a local day, so it never shifts by a time zone. */
export function formatDay(day: string): string {
  const [year, month, date] = day.split('-').map(Number)
  return dateFormat.format(new Date(year, month - 1, date))
}

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 })
const plain = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 })

/** "₹13,049 / g" for priced items; "24,856.5" for index values, which have no unit. */
export const formatPrice = (price: number, unit: string) =>
  unit ? `${rupees.format(price)} / ${unit}` : plain.format(price)
