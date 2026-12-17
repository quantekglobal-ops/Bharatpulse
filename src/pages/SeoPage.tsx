import AddIcon from '@mui/icons-material/Add'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import Stack from '@mui/material/Stack'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AppButton } from '@/components/common/AppButton'
import { AppCard } from '@/components/common/AppCard'
import { AppChip } from '@/components/common/AppChip'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppSelect } from '@/components/common/AppSelect'
import { AppTable } from '@/components/common/AppTable'
import type { AppTableColumn } from '@/components/common/AppTable'
import { AppTypography } from '@/components/common/AppTypography'
import { ListState } from '@/components/common/ListState'
import { RecordFilters } from '@/components/common/RecordFilters'
import { StatusSwitch } from '@/components/common/StatusSwitch'
import { PageHeader } from '@/components/layout/PageHeader'
import { isSeoPageKey, seoPageKeys, seoPages } from '@/constants/seoPages'
import { SeoFormDialog } from '@/features/seo/components/SeoFormDialog'
import { useAsyncData } from '@/hooks/useAsyncData'
import { useFormDialog } from '@/hooks/useFormDialog'
import { useNotify } from '@/hooks/useNotify'
import { useRecordFilters } from '@/hooks/useRecordFilters'
import { useStatusChange } from '@/hooks/useStatusChange'
import type { SeoMeta } from '@/interfaces/seo'
import { listSeo, setSeoStatus } from '@/services/seoService'
import { listPageStyles as styles, seoPageStyles } from '@/theme/styles'
import { formatDate } from '@/utils/format'

const ALL_PAGES = 'all'

const pageFilterOptions = [
  { value: ALL_PAGES, label: 'All pages' },
  ...seoPageKeys.map((key) => ({ value: key, label: seoPages[key].label })),
]

const pageOrder = new Map(seoPageKeys.map((key, index) => [key, index]))

/** In the app's page order. */
const byPage = (a: SeoMeta, b: SeoMeta) => (pageOrder.get(a.page) ?? 0) - (pageOrder.get(b.page) ?? 0)

const searchText = ({ page, title, description, keywords }: SeoMeta) =>
  `${seoPages[page]?.label ?? page} ${seoPages[page]?.pattern ?? ''} ${title} ${description} ${keywords}`

const nameOf = ({ page }: SeoMeta) => seoPages[page]?.label ?? page

export default function SeoPage() {
  const notify = useNotify()
  const entries = useAsyncData(listSeo)

  // The page filter is in the address, so a filtered list can be shared or bookmarked.
  const [params, setParams] = useSearchParams()
  const pageParam = params.get('page') ?? ''
  const pageFilter = isSeoPageKey(pageParam) ? pageParam : ALL_PAGES

  const onPage = useMemo(
    () => entries.data && entries.data.filter(({ page }) => pageFilter === ALL_PAGES || page === pageFilter).sort(byPage),
    [entries.data, pageFilter],
  )
  const { search, setSearch, status, setStatus, filtered } = useRecordFilters(onPage, searchText)
  const { changeStatus, pending } = useStatusChange(setSeoStatus, entries.setData, 'SEO meta data', nameOf)
  const dialog = useFormDialog<SeoMeta>()

  // Each page type has one entry at most. The ones with none yet are pointed out, and only they can be added.
  const usedPages = useMemo(() => (entries.data ?? []).map(({ page }) => page), [entries.data])
  const missingPages = useMemo(() => seoPageKeys.filter((key) => !usedPages.includes(key)), [usedPages])

  const saved = (meta: SeoMeta, added: boolean) => {
    entries.setData((rows) => (added ? [meta, ...(rows ?? [])] : (rows ?? []).map((row) => (row.id === meta.id ? meta : row))))
    dialog.close()
    notify(added ? `SEO meta data for ${nameOf(meta)} added.` : `SEO meta data for ${nameOf(meta)} saved.`)
  }

  const columns: AppTableColumn<SeoMeta>[] = [
    {
      id: 'page',
      label: 'Page',
      render: (row) => (
        <Stack sx={seoPageStyles.page}>
          <AppTypography variant="subtitle2">{seoPages[row.page]?.label ?? row.page}</AppTypography>
          <AppTypography variant="caption" component="code" sx={styles.code}>
            {seoPages[row.page]?.pattern}
          </AppTypography>
        </Stack>
      ),
    },
    {
      id: 'meta',
      label: 'Title and description',
      wrap: true,
      render: (row) => (
        <Stack sx={seoPageStyles.title}>
          <AppTypography variant="subtitle2">{row.title}</AppTypography>
          <AppTypography variant="caption" color="text.secondary" sx={styles.clamp}>
            {row.description}
          </AppTypography>
        </Stack>
      ),
    },
    {
      id: 'robots',
      label: 'Search engines',
      render: (row) => (
        <Stack direction="row" sx={seoPageStyles.chips}>
          <AppChip label={row.index ? 'index' : 'noindex'} color={row.index ? 'success' : 'warning'} />
          <AppChip label={row.follow ? 'follow' : 'nofollow'} color={row.follow ? 'success' : 'warning'} variant="outlined" />
        </Stack>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: (row) => (
        <StatusSwitch status={row.status} name={nameOf(row)} disabled={pending.has(row.id)} onChange={(next) => changeStatus(row, next)} />
      ),
    },
    { id: 'updated', label: 'Updated', render: (row) => formatDate(row.updatedAt) },
    {
      id: 'actions',
      label: 'Actions',
      align: 'right',
      render: (row) => (
        <AppIconButton label={`Edit SEO meta data for ${nameOf(row)}`} color="primary" onClick={() => dialog.openEdit(row)}>
          <EditOutlinedIcon />
        </AppIconButton>
      ),
    },
  ]

  const ready = entries.data !== null

  return (
    <>
      <PageHeader
        title="SEO Meta Data"
        subtitle="Titles, descriptions and search settings of the app's pages, one entry per page. Placeholders such as {state} fill in on every address of it."
        actions={
          <AppButton startIcon={<AddIcon />} onClick={dialog.openAdd} disabled={!ready || missingPages.length === 0}>
            Add Meta Data
          </AppButton>
        }
      />
      <ListState
        loading={entries.loading}
        error={entries.error}
        ready={ready}
        onRetry={entries.reload}
        what="the SEO meta data"
      >
        <AppCard sx={styles.card}>
          <RecordFilters
            searchLabel="Search pages, titles and descriptions"
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
            shown={filtered.length}
            total={onPage?.length ?? 0}
          >
            <AppSelect
              label="Page"
              size="small"
              value={pageFilter}
              options={pageFilterOptions}
              onChange={(value) => setParams(value === ALL_PAGES ? {} : { page: value }, { replace: true })}
              sx={styles.filter}
            />
          </RecordFilters>
          <AppTable
            label="SEO meta data"
            columns={columns}
            rows={filtered}
            getRowKey={(row) => row.id}
            pageSize={25}
            emptyMessage={onPage?.length ? 'Nothing matches the search.' : 'No meta data here yet. Add the first.'}
          />
          {missingPages.length > 0 && (
            <AppTypography variant="caption" color="warning.main" component="p" sx={seoPageStyles.missing}>
              No meta data yet for: {missingPages.map((key) => seoPages[key].label).join(', ')}. These pages use the site's
              general title and description.
            </AppTypography>
          )}
        </AppCard>
      </ListState>
      <SeoFormDialog
        key={dialog.key}
        open={dialog.open}
        meta={dialog.editing}
        usedPages={usedPages}
        onClose={dialog.close}
        onSaved={saved}
      />
    </>
  )
}
