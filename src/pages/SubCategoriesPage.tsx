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
import { SubCategoryFormDialog } from '@/features/subCategories/components/SubCategoryFormDialog'
import { useAsyncData } from '@/hooks/useAsyncData'
import { useFormDialog } from '@/hooks/useFormDialog'
import { useNotify } from '@/hooks/useNotify'
import { useRecordFilters } from '@/hooks/useRecordFilters'
import { useStatusChange } from '@/hooks/useStatusChange'
import type { SubCategory } from '@/interfaces/subCategory'
import { listCategories } from '@/services/categoryService'
import { listSubCategories, setSubCategoryStatus } from '@/services/subCategoryService'
import { listPageStyles as styles } from '@/theme/styles'
import { formatDate } from '@/utils/format'

const ALL_CATEGORIES = 'all'

export default function SubCategoriesPage() {
  const notify = useNotify()
  const subCategories = useAsyncData(listSubCategories)
  const categories = useAsyncData(listCategories)
  // The category filter is in the address, so the Category List can link to one category's sub categories.
  const [params, setParams] = useSearchParams()
  const categoryFilter = params.get('category') ?? ALL_CATEGORIES

  const categoryById = useMemo(() => new Map((categories.data ?? []).map((category) => [category.id, category])), [categories.data])

  const searchText = useCallback(
    ({ name, slug, categoryId }: SubCategory) => `${name} ${slug} ${categoryById.get(categoryId)?.name ?? ''}`,
    [categoryById],
  )
  const inCategory = useMemo(
    () =>
      subCategories.data &&
      subCategories.data.filter(({ categoryId }) => categoryFilter === ALL_CATEGORIES || categoryId === categoryFilter),
    [subCategories.data, categoryFilter],
  )
  const { search, setSearch, status, setStatus, filtered } = useRecordFilters(inCategory, searchText)
  const { changeStatus, pending } = useStatusChange(setSubCategoryStatus, subCategories.setData, 'Sub category')
  const dialog = useFormDialog<SubCategory>()

  const categoryOptions = useMemo(
    () => [
      { value: ALL_CATEGORIES, label: 'All categories' },
      ...(categories.data ?? []).map(({ id, name }) => ({ value: id, label: name })),
    ],
    [categories.data],
  )

  const changeCategoryFilter = (value: string) =>
    setParams(value === ALL_CATEGORIES ? {} : { category: value }, { replace: true })

  const saved = (subCategory: SubCategory, added: boolean) => {
    subCategories.setData((rows) =>
      added ? [subCategory, ...(rows ?? [])] : (rows ?? []).map((row) => (row.id === subCategory.id ? subCategory : row)),
    )
    dialog.close()
    notify(added ? `Sub category "${subCategory.name}" added.` : `Sub category "${subCategory.name}" saved.`)
  }

  const columns: AppTableColumn<SubCategory>[] = [
    { id: 'name', label: 'Name', render: (row) => <AppTypography variant="subtitle2">{row.name}</AppTypography> },
    {
      id: 'category',
      label: 'Category',
      render: (row) => {
        const category = categoryById.get(row.categoryId)
        if (!category) return '–'
        return (
          <>
            {category.name}
            {category.status === 'inactive' && (
              <AppTypography variant="caption" color="warning.main" component="span" sx={styles.note}>
                (inactive)
              </AppTypography>
            )}
          </>
        )
      },
    },
    {
      id: 'slug',
      label: 'Slug',
      render: (row) => (
        <AppTypography variant="body2" component="code" sx={styles.code}>
          {row.slug}
        </AppTypography>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: (row) => (
        <StatusSwitch
          status={row.status}
          name={row.name}
          disabled={pending.has(row.id)}
          onChange={(next) => changeStatus(row, next)}
        />
      ),
    },
    { id: 'updated', label: 'Updated', render: (row) => formatDate(row.updatedAt) },
    {
      id: 'actions',
      label: 'Actions',
      align: 'right',
      render: (row) => (
        <AppIconButton label={`Edit ${row.name}`} color="primary" onClick={() => dialog.openEdit(row)}>
          <EditOutlinedIcon />
        </AppIconButton>
      ),
    },
  ]

  const ready = subCategories.data !== null && categories.data !== null

  return (
    <>
      <PageHeader
        title="Sub Category List"
        subtitle="Add, edit and switch sub categories on or off. Inactive sub categories are hidden from the app."
        actions={
          <AppButton startIcon={<AddIcon />} onClick={dialog.openAdd} disabled={!categories.data}>
            Add Sub Category
          </AppButton>
        }
      />
      <ListState
        loading={subCategories.loading || categories.loading}
        error={subCategories.error ?? categories.error}
        ready={ready}
        onRetry={() => {
          subCategories.reload()
          categories.reload()
        }}
        what="the sub categories"
      >
        <AppCard sx={styles.card}>
          <RecordFilters
            searchLabel="Search sub categories"
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
            shown={filtered.length}
            total={inCategory?.length ?? 0}
          >
            <AppSelect
              label="Category"
              size="small"
              value={categoryById.has(categoryFilter) ? categoryFilter : ALL_CATEGORIES}
              options={categoryOptions}
              onChange={changeCategoryFilter}
              sx={styles.filter}
            />
          </RecordFilters>
          <AppTable
            label="Sub categories"
            columns={columns}
            rows={filtered}
            getRowKey={(row) => row.id}
            pageSize={10}
            emptyMessage={inCategory?.length ? 'No sub categories match the search.' : 'No sub categories here yet. Add the first one.'}
          />
        </AppCard>
      </ListState>
      <SubCategoryFormDialog
        key={dialog.key}
        open={dialog.open}
        subCategory={dialog.editing}
        categories={categories.data ?? []}
        defaultCategoryId={
          categoryById.get(categoryFilter)?.status === 'active' && categoryById.get(categoryFilter)?.hasSubCategories
            ? categoryFilter
            : ''
        }
        onClose={dialog.close}
        onSaved={saved}
      />
    </>
  )
}
