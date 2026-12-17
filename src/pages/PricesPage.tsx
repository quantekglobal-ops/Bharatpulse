import AddIcon from '@mui/icons-material/Add'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AppButton } from '@/components/common/AppButton'
import { AppCard } from '@/components/common/AppCard'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppSelect } from '@/components/common/AppSelect'
import { AppTable } from '@/components/common/AppTable'
import type { AppTableColumn } from '@/components/common/AppTable'
import { AppTypography } from '@/components/common/AppTypography'
import { ListState } from '@/components/common/ListState'
import { RecordFilters } from '@/components/common/RecordFilters'
import { StatusSwitch } from '@/components/common/StatusSwitch'
import { PageHeader } from '@/components/layout/PageHeader'
import { PriceFormDialog } from '@/features/prices/components/PriceFormDialog'
import { useAsyncData } from '@/hooks/useAsyncData'
import { useFormDialog } from '@/hooks/useFormDialog'
import { useNotify } from '@/hooks/useNotify'
import { useRecordFilters } from '@/hooks/useRecordFilters'
import { useStatusChange } from '@/hooks/useStatusChange'
import type { PriceEntry } from '@/interfaces/price'
import { listCategories } from '@/services/categoryService'
import { listCities } from '@/services/cityService'
import { listPrices, setPriceStatus } from '@/services/priceService'
import { listStates } from '@/services/stateService'
import { listSubCategories } from '@/services/subCategoryService'
import { listPageStyles as styles } from '@/theme/styles'
import { formatDay, formatPrice } from '@/utils/format'

const ALL = 'all'

const itemName = ({ itemName }: PriceEntry) => itemName

/** Newest day first, then by item. */
const byDateThenItem = (a: PriceEntry, b: PriceEntry) => b.date.localeCompare(a.date) || a.itemName.localeCompare(b.itemName)

export default function PricesPage() {
  const notify = useNotify()
  const prices = useAsyncData(listPrices)
  const categories = useAsyncData(listCategories)
  const subCategories = useAsyncData(listSubCategories)
  const states = useAsyncData(listStates)
  const cities = useAsyncData(listCities)
  const sources = [prices, categories, subCategories, states, cities]

  // Filters are in the address, so a filtered list can be shared or bookmarked.
  const [params, setParams] = useSearchParams()
  const categoryFilter = params.get('category') ?? ALL
  const subCategoryFilter = params.get('subCategory') ?? ALL

  const nameMaps = useMemo(
    () => ({
      category: new Map((categories.data ?? []).map(({ id, name }) => [id, name])),
      subCategory: new Map((subCategories.data ?? []).map((sub) => [sub.id, sub])),
      state: new Map((states.data ?? []).map(({ id, name }) => [id, name])),
      city: new Map((cities.data ?? []).map(({ id, name }) => [id, name])),
    }),
    [categories.data, subCategories.data, states.data, cities.data],
  )

  const placeOf = useCallback(
    ({ stateId, cityId }: PriceEntry) => {
      if (!stateId) return 'All India'
      const state = nameMaps.state.get(stateId) ?? 'Unknown state'
      return cityId ? `${nameMaps.city.get(cityId) ?? 'Unknown city'}, ${state}` : state
    },
    [nameMaps],
  )

  const searchText = useCallback(
    (row: PriceEntry) => {
      const sub = nameMaps.subCategory.get(row.subCategoryId)
      return `${row.itemName} ${sub?.name ?? ''} ${nameMaps.category.get(sub?.categoryId ?? '') ?? ''} ${placeOf(row)}`
    },
    [nameMaps, placeOf],
  )

  const inFilter = useMemo(
    () =>
      prices.data &&
      prices.data
        .filter(({ subCategoryId }) => {
          const sub = nameMaps.subCategory.get(subCategoryId)
          return (
            (categoryFilter === ALL || sub?.categoryId === categoryFilter) &&
            (subCategoryFilter === ALL || subCategoryId === subCategoryFilter)
          )
        })
        .sort(byDateThenItem),
    [prices.data, nameMaps, categoryFilter, subCategoryFilter],
  )
  const { search, setSearch, status, setStatus, filtered } = useRecordFilters(inFilter, searchText)
  const { changeStatus, pending } = useStatusChange(setPriceStatus, prices.setData, 'Price of', itemName)
  const dialog = useFormDialog<PriceEntry>()

  const categoryOptions = useMemo(
    () => [{ value: ALL, label: 'All categories' }, ...(categories.data ?? []).map(({ id, name }) => ({ value: id, label: name }))],
    [categories.data],
  )
  const subCategoryOptions = useMemo(
    () => [
      { value: ALL, label: 'All sub categories' },
      ...(subCategories.data ?? [])
        .filter(({ categoryId }) => categoryFilter === ALL || categoryId === categoryFilter)
        .map(({ id, name }) => ({ value: id, label: name })),
    ],
    [subCategories.data, categoryFilter],
  )

  const setFilters = (category: string, subCategory: string) => {
    const next: Record<string, string> = {}
    if (category !== ALL) next.category = category
    if (subCategory !== ALL) next.subCategory = subCategory
    setParams(next, { replace: true })
  }

  const saved = (price: PriceEntry, added: boolean) => {
    prices.setData((rows) => (added ? [price, ...(rows ?? [])] : (rows ?? []).map((row) => (row.id === price.id ? price : row))))
    dialog.close()
    notify(added ? `Price of "${price.itemName}" added.` : `Price of "${price.itemName}" saved.`)
  }

  const columns: AppTableColumn<PriceEntry>[] = [
    {
      id: 'item',
      label: 'Item',
      render: (row) => {
        const sub = nameMaps.subCategory.get(row.subCategoryId)
        return (
          <>
            <AppTypography variant="subtitle2">{row.itemName}</AppTypography>
            <AppTypography variant="caption" color="text.secondary">
              {sub ? `${nameMaps.category.get(sub.categoryId) ?? 'Unknown'} › ${sub.name}` : 'Unknown sub category'}
            </AppTypography>
          </>
        )
      },
    },
    {
      id: 'price',
      label: 'Price',
      align: 'right',
      render: (row) => (
        <AppTypography variant="body2" component="span" sx={styles.number}>
          {formatPrice(row.price, row.unit)}
        </AppTypography>
      ),
    },
    { id: 'place', label: 'Place', render: placeOf },
    { id: 'date', label: 'Date', render: (row) => formatDay(row.date) },
    {
      id: 'status',
      label: 'Status',
      render: (row) => (
        <StatusSwitch
          status={row.status}
          name={row.itemName}
          disabled={pending.has(row.id)}
          onChange={(next) => changeStatus(row, next)}
        />
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      align: 'right',
      render: (row) => (
        <AppIconButton label={`Edit the price of ${row.itemName}`} color="primary" onClick={() => dialog.openEdit(row)}>
          <EditOutlinedIcon />
        </AppIconButton>
      ),
    },
  ]

  const ready = sources.every(({ data }) => data !== null)

  return (
    <>
      <PageHeader
        title="Price List"
        subtitle="Prices, rates and values of the items in each sub category. Inactive prices are hidden from the app."
        actions={
          <AppButton startIcon={<AddIcon />} onClick={dialog.openAdd} disabled={!ready}>
            Add Price
          </AppButton>
        }
      />
      <ListState
        loading={sources.some(({ loading }) => loading)}
        error={sources.find(({ error }) => error)?.error ?? null}
        ready={ready}
        onRetry={() => sources.forEach(({ reload }) => reload())}
        what="the prices"
      >
        <AppCard sx={styles.card}>
          <RecordFilters
            searchLabel="Search by item, sub category or place"
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
            shown={filtered.length}
            total={inFilter?.length ?? 0}
          >
            <AppSelect
              label="Category"
              size="small"
              value={nameMaps.category.has(categoryFilter) ? categoryFilter : ALL}
              options={categoryOptions}
              onChange={(category) => setFilters(category, ALL)}
              sx={styles.filter}
            />
            <AppSelect
              label="Sub category"
              size="small"
              value={subCategoryOptions.some(({ value }) => value === subCategoryFilter) ? subCategoryFilter : ALL}
              options={subCategoryOptions}
              onChange={(subCategory) => setFilters(categoryFilter, subCategory)}
              sx={styles.filter}
            />
          </RecordFilters>
          <AppTable
            label="Prices"
            columns={columns}
            rows={filtered}
            getRowKey={(row) => row.id}
            pageSize={10}
            emptyMessage={inFilter?.length ? 'No prices match the search.' : 'No prices here yet. Add the first one.'}
          />
        </AppCard>
      </ListState>
      <PriceFormDialog
        key={dialog.key}
        open={dialog.open}
        price={dialog.editing}
        categories={categories.data ?? []}
        subCategories={subCategories.data ?? []}
        states={states.data ?? []}
        cities={cities.data ?? []}
        defaultSubCategoryId={subCategoryFilter !== ALL ? subCategoryFilter : ''}
        onClose={dialog.close}
        onSaved={saved}
      />
    </>
  )
}
