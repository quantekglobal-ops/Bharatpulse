import type { Product } from '@/interfaces/rates'
import { getAppData } from '@/services/appDataService'

/** Display details only; prices come from the rate service. */
export const products: Product[] = getAppData().subCategories.flatMap(({ categoryId, name, items }) =>
  items.map((item) => ({ ...item, category: categoryId, group: name })),
)

export const productsIn = (category: string) =>
  products.filter((product) => product.category === category)

export const groupsIn = (category: string) => [
  ...new Set(productsIn(category).map(({ group }) => group)),
]
