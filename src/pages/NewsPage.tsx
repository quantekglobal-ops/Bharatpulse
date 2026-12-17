import AddIcon from '@mui/icons-material/Add'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import Link from '@mui/material/Link'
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
import { NewsFormDialog } from '@/features/news/components/NewsFormDialog'
import { useAsyncData } from '@/hooks/useAsyncData'
import { useFormDialog } from '@/hooks/useFormDialog'
import { useNotify } from '@/hooks/useNotify'
import { useRecordFilters } from '@/hooks/useRecordFilters'
import { useStatusChange } from '@/hooks/useStatusChange'
import type { NewsArticle } from '@/interfaces/news'
import { listCategories } from '@/services/categoryService'
import { listNews, setNewsStatus } from '@/services/newsService'
import { listSubCategories } from '@/services/subCategoryService'
import { listPageStyles as styles } from '@/theme/styles'
import { formatDay } from '@/utils/format'

const ALL_CATEGORIES = 'all'

const headlineOf = ({ headline }: NewsArticle) => headline

/** Newest first. */
const byNewest = (a: NewsArticle, b: NewsArticle) =>
  b.publishedOn.localeCompare(a.publishedOn) || b.createdAt.localeCompare(a.createdAt)

export default function NewsPage() {
  const notify = useNotify()
  const news = useAsyncData(listNews)
  const categories = useAsyncData(listCategories)
  const subCategories = useAsyncData(listSubCategories)
  const sources = [news, categories, subCategories]

  // The category filter is in the address, so a filtered list can be shared or bookmarked.
  const [params, setParams] = useSearchParams()
  const categoryFilter = params.get('category') ?? ALL_CATEGORIES

  const categoryName = useMemo(() => new Map((categories.data ?? []).map(({ id, name }) => [id, name])), [categories.data])
  const subCategoryName = useMemo(
    () => new Map((subCategories.data ?? []).map(({ id, name }) => [id, name])),
    [subCategories.data],
  )

  const searchText = useCallback(
    ({ headline, summary, source, categoryId, subCategoryId }: NewsArticle) =>
      `${headline} ${summary} ${source} ${categoryName.get(categoryId) ?? ''} ${subCategoryName.get(subCategoryId ?? '') ?? ''}`,
    [categoryName, subCategoryName],
  )

  const inCategory = useMemo(
    () =>
      news.data &&
      news.data
        .filter(({ categoryId }) => categoryFilter === ALL_CATEGORIES || categoryId === categoryFilter)
        .sort(byNewest),
    [news.data, categoryFilter],
  )
  const { search, setSearch, status, setStatus, filtered } = useRecordFilters(inCategory, searchText)
  const { changeStatus, pending } = useStatusChange(setNewsStatus, news.setData, 'News', headlineOf)
  const dialog = useFormDialog<NewsArticle>()

  const categoryOptions = useMemo(
    () => [
      { value: ALL_CATEGORIES, label: 'All categories' },
      ...(categories.data ?? []).map(({ id, name }) => ({ value: id, label: name })),
    ],
    [categories.data],
  )

  const saved = (article: NewsArticle, added: boolean) => {
    news.setData((rows) => (added ? [article, ...(rows ?? [])] : (rows ?? []).map((row) => (row.id === article.id ? article : row))))
    dialog.close()
    notify(added ? `News "${article.headline}" added.` : `News "${article.headline}" saved.`)
  }

  const columns: AppTableColumn<NewsArticle>[] = [
    {
      id: 'headline',
      label: 'Headline',
      wrap: true,
      render: (row) => (
        <>
          <AppTypography variant="subtitle2">{row.headline}</AppTypography>
          <AppTypography variant="caption" color="text.secondary" sx={styles.clamp}>
            {row.summary}
          </AppTypography>
        </>
      ),
    },
    {
      id: 'category',
      label: 'Category',
      render: (row) => (
        <>
          {categoryName.get(row.categoryId) ?? '–'}
          {row.subCategoryId && (
            <AppTypography variant="caption" color="text.secondary" component="p">
              {subCategoryName.get(row.subCategoryId) ?? 'Unknown sub category'}
            </AppTypography>
          )}
        </>
      ),
    },
    {
      id: 'source',
      label: 'Source',
      render: (row) =>
        row.sourceUrl ? (
          <Link
            href={row.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${row.source}: read the full story (opens in a new tab)`}
          >
            {row.source}
          </Link>
        ) : (
          row.source
        ),
    },
    { id: 'published', label: 'Published', render: (row) => formatDay(row.publishedOn) },
    {
      id: 'status',
      label: 'Status',
      render: (row) => (
        <StatusSwitch
          status={row.status}
          name={row.headline}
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
        <AppIconButton label={`Edit "${row.headline}"`} color="primary" onClick={() => dialog.openEdit(row)}>
          <EditOutlinedIcon />
        </AppIconButton>
      ),
    },
  ]

  const ready = sources.every(({ data }) => data !== null)

  return (
    <>
      <PageHeader
        title="News List"
        subtitle="News and articles shown under each category. Inactive stories are hidden from the app."
        actions={
          <AppButton startIcon={<AddIcon />} onClick={dialog.openAdd} disabled={!ready}>
            Add News
          </AppButton>
        }
      />
      <ListState
        loading={sources.some(({ loading }) => loading)}
        error={sources.find(({ error }) => error)?.error ?? null}
        ready={ready}
        onRetry={() => sources.forEach(({ reload }) => reload())}
        what="the news"
      >
        <AppCard sx={styles.card}>
          <RecordFilters
            searchLabel="Search headlines, summaries and sources"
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
              value={categoryName.has(categoryFilter) ? categoryFilter : ALL_CATEGORIES}
              options={categoryOptions}
              onChange={(value) => setParams(value === ALL_CATEGORIES ? {} : { category: value }, { replace: true })}
              sx={styles.filter}
            />
          </RecordFilters>
          <AppTable
            label="News"
            columns={columns}
            rows={filtered}
            getRowKey={(row) => row.id}
            pageSize={10}
            emptyMessage={inCategory?.length ? 'No news matches the search.' : 'No news here yet. Add the first story.'}
          />
        </AppCard>
      </ListState>
      <NewsFormDialog
        key={dialog.key}
        open={dialog.open}
        article={dialog.editing}
        categories={categories.data ?? []}
        subCategories={subCategories.data ?? []}
        defaultCategoryId={categoryFilter !== ALL_CATEGORIES ? categoryFilter : ''}
        onClose={dialog.close}
        onSaved={saved}
      />
    </>
  )
}
