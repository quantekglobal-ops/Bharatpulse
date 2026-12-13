import type { Product, RateQuote } from '@/interfaces/rates'

export interface PricedItem {
  product: Product
  quote: RateQuote
}

/** Pairs products with their quotes, leaving out products without one. */
export const pricedItems = (products: Product[], quotes: RateQuote[]): PricedItem[] =>
  products.flatMap((product) => {
    const quote = quotes.find(({ productId }) => productId === product.id)
    return quote ? [{ product, quote }] : []
  })
