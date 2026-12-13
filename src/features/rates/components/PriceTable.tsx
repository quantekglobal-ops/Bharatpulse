import { AppTable } from '@/components/common/AppTable'
import type { AppTableColumn } from '@/components/common/AppTable'
import { AppTypography } from '@/components/common/AppTypography'
import type { Product } from '@/interfaces/rates'
import { formatPrice } from '@/utils/format'
import type { PricedItem } from '../pricedItems'
import { PriceChange } from './PriceChange'

interface PriceTableProps {
  /** Read out by screen readers. */
  label: string
  items: PricedItem[]
  /** Adds the previous day's price. */
  showDayBefore?: boolean
  highlightedId?: string
}

/** Items of a category or sub category with their price and daily change. */
export function PriceTable({ label, items, showDayBefore = false, highlightedId }: PriceTableProps) {
  const priceOf = ({ unit }: Product, price: number) => formatPrice(price, unit)

  const dayBefore: AppTableColumn<PricedItem> = {
    id: 'dayBefore',
    label: 'Day before',
    align: 'right',
    render: ({ product, quote }) => priceOf(product, quote.price - quote.change),
  }
  const columns: AppTableColumn<PricedItem>[] = [
    { id: 'item', label: 'Item', render: ({ product }) => product.name },
    {
      id: 'price',
      label: showDayBefore ? 'Latest' : 'Price',
      align: 'right',
      render: ({ product, quote }) => (
        <AppTypography variant="subtitle2" component="span">
          {priceOf(product, quote.price)}
        </AppTypography>
      ),
    },
    ...(showDayBefore ? [dayBefore] : []),
    {
      id: 'change',
      label: 'Change',
      align: 'right',
      render: ({ quote }) => <PriceChange change={quote.change} />,
    },
  ]

  return (
    <AppTable
      label={label}
      columns={columns}
      rows={items}
      getRowKey={({ product }) => product.id}
      isHighlighted={({ product }) => product.id === highlightedId}
    />
  )
}
