import { categoryLook } from '@/constants/categoryIcons'
import { getAppData } from '@/services/appDataService'
import type { Category, CategoryFilter, CategoryPanels, CategorySlug, Column, RecordLayout, RecordRow } from '@/types/category'

/** The part of a Live Data category that needs code: how its records are laid out. */
type CategoryLayout<Row> = RecordLayout<Row> & {
  slug: CategorySlug
  columns: Column<Row>[]
  /** How the sub categories filter the records. */
  filter?: { kind: 'row'; key: Extract<keyof Row, string> } | { kind: 'column' }
  /** Tools shown in place of the records while a filter option is chosen, keyed by its `liveFilter`. */
  panels?: CategoryPanels
}

/**
 * Joins a layout with the category's name, icon, colour and filters from the app data.
 * Type-checks it against its own row type, then widens it so all categories can live in one list.
 */
export function defineCategory<Row extends RecordRow>(layout: CategoryLayout<Row>): Category {
  const { slug, columns, filter } = layout
  const { categories, subCategories } = getAppData()
  const data = categories.find(({ id }) => id === slug)
  const options = subCategories.flatMap(({ categoryId, liveFilter }) =>
    categoryId === slug && liveFilter ? [liveFilter] : [],
  )

  const toFilter = (): CategoryFilter<Row> | undefined => {
    if (!filter || options.length === 0) return undefined
    if (filter.kind === 'row') return { ...filter, options }
    const keys = columns.map(({ key }) => key)
    return { kind: 'column', options: keys.filter((key) => options.includes(key)) }
  }

  const category: Category<Row> = {
    ...layout,
    title: data?.liveData?.title ?? slug,
    shortLabel: data?.name ?? slug,
    subtitle: data?.liveData?.subtitle ?? '',
    ...categoryLook(data ?? { icon: '', color: '' }),
    filter: toFilter(),
  }
  return category as unknown as Category
}
