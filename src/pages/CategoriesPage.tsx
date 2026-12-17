import AddIcon from '@mui/icons-material/Add'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import { useMemo } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { AppButton } from '@/components/common/AppButton'
import { AppCard } from '@/components/common/AppCard'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTable } from '@/components/common/AppTable'
import type { AppTableColumn } from '@/components/common/AppTable'
import { AppTypography } from '@/components/common/AppTypography'
import { ListState } from '@/components/common/ListState'
import { RecordFilters } from '@/components/common/RecordFilters'
import { StatusSwitch } from '@/components/common/StatusSwitch'
import { PageHeader } from '@/components/layout/PageHeader'
import { routes } from '@/constants/routes'
import { CategoryIconBadge } from '@/features/categories/components/CategoryIconBadge'
import { CategoryFormDialog } from '@/features/categories/components/CategoryFormDialog'
import { useAsyncData } from '@/hooks/useAsyncData'
import { useFormDialog } from '@/hooks/useFormDialog'
import { useNotify } from '@/hooks/useNotify'
import { useRecordFilters } from '@/hooks/useRecordFilters'
import { useStatusChange } from '@/hooks/useStatusChange'
import type { Category } from '@/interfaces/category'
import { listCategories, setCategoryStatus } from '@/services/categoryService'
import { listSubCategories } from '@/services/subCategoryService'
import { categoryIconStyles, listPageStyles as styles } from '@/theme/styles'
import { formatDate } from '@/utils/format'

const searchText = ({ name, slug, icon, description }: Category) => `${name} ${slug} ${icon} ${description}`

export default function CategoriesPage() {
  const notify = useNotify()
  const categories = useAsyncData(listCategories)
  // Only for the number of sub categories in each.
  const subCategories = useAsyncData(listSubCategories)
  const { search, setSearch, status, setStatus, filtered } = useRecordFilters(categories.data, searchText)
  const { changeStatus, pending } = useStatusChange(setCategoryStatus, categories.setData, 'Category')
  const dialog = useFormDialog<Category>()

  const subCount = useMemo(() => {
    const counts = new Map<string, number>()
    subCategories.data?.forEach(({ categoryId }) => counts.set(categoryId, (counts.get(categoryId) ?? 0) + 1))
    return counts
  }, [subCategories.data])

  const saved = (category: Category, added: boolean) => {
    categories.setData((rows) =>
      added ? [category, ...(rows ?? [])] : (rows ?? []).map((row) => (row.id === category.id ? category : row)),
    )
    dialog.close()
    notify(added ? `Category "${category.name}" added.` : `Category "${category.name}" saved.`)
  }

  const columns: AppTableColumn<Category>[] = [
    {
      id: 'name',
      label: 'Name',
      wrap: true,
      render: (row) => (
        <Stack direction="row" spacing={1.5} sx={categoryIconStyles.nameCell}>
          <CategoryIconBadge icon={row.icon} color={row.color} />
          <Box sx={categoryIconStyles.nameText}>
            <AppTypography variant="subtitle2">{row.name}</AppTypography>
            {row.description && (
              <AppTypography variant="caption" color="text.secondary">
                {row.description}
              </AppTypography>
            )}
          </Box>
        </Stack>
      ),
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
      id: 'icon',
      label: 'Icon code',
      render: (row) => (
        <AppTypography variant="body2" component="code" sx={styles.code}>
          {row.icon}
        </AppTypography>
      ),
    },
    {
      id: 'subCategories',
      label: 'Sub categories',
      align: 'right',
      render: (row) =>
        !row.hasSubCategories ? (
          <AppTypography variant="body2" color="text.secondary" component="span">
            No
          </AppTypography>
        ) : subCategories.data ? (
          <Link
            component={RouterLink}
            to={`${routes.subCategories}?category=${encodeURIComponent(row.id)}`}
            aria-label={`${subCount.get(row.id) ?? 0} sub categories in ${row.name}`}
          >
            {subCount.get(row.id) ?? 0}
          </Link>
        ) : (
          '–'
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

  return (
    <>
      <PageHeader
        title="Category List"
        subtitle="Add, edit and switch categories on or off. Inactive categories are hidden from the app."
        actions={
          <AppButton startIcon={<AddIcon />} onClick={dialog.openAdd}>
            Add Category
          </AppButton>
        }
      />
      <ListState
        loading={categories.loading}
        error={categories.error}
        ready={categories.data !== null}
        onRetry={categories.reload}
        what="the categories"
      >
        <AppCard sx={styles.card}>
          <RecordFilters
            searchLabel="Search categories"
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
            shown={filtered.length}
            total={categories.data?.length ?? 0}
          />
          <AppTable
            label="Categories"
            columns={columns}
            rows={filtered}
            getRowKey={(row) => row.id}
            pageSize={10}
            emptyMessage={categories.data?.length ? 'No categories match the search.' : 'No categories yet. Add the first one.'}
          />
        </AppCard>
      </ListState>
      <CategoryFormDialog
        key={dialog.key}
        open={dialog.open}
        category={dialog.editing}
        onClose={dialog.close}
        onSaved={saved}
      />
    </>
  )
}
