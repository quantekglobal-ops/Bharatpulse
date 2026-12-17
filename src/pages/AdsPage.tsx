import AddIcon from '@mui/icons-material/Add'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import Link from '@mui/material/Link'
import { useCallback, useMemo } from 'react'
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
import { adTypeLabels, screenOf } from '@/constants/adPositions'
import type { AdType } from '@/constants/adPositions'
import { AdFormDialog } from '@/features/ads/components/AdFormDialog'
import { AdThumb } from '@/features/ads/components/AdThumb'
import { useAsyncData } from '@/hooks/useAsyncData'
import { useFormDialog } from '@/hooks/useFormDialog'
import { useNotify } from '@/hooks/useNotify'
import { useRecordFilters } from '@/hooks/useRecordFilters'
import { useStatusChange } from '@/hooks/useStatusChange'
import type { Ad, AdSchedule } from '@/interfaces/ad'
import { adSchedule, listAds, setAdStatus } from '@/services/adService'
import { listCategories } from '@/services/categoryService'
import { adsPageStyles, listPageStyles as styles } from '@/theme/styles'
import { formatDay, todayISO } from '@/utils/format'

const ALL_TYPES = 'all'

const typeFilterOptions = [
  { value: ALL_TYPES, label: 'All ads' },
  ...(Object.keys(adTypeLabels) as AdType[]).map((type) => ({ value: type, label: `${adTypeLabels[type]}s` })),
]

const scheduleChip: Record<AdSchedule, { label: string; color: 'success' | 'info' | 'default' }> = {
  running: { label: 'Running', color: 'success' },
  scheduled: { label: 'Scheduled', color: 'info' },
  ended: { label: 'Ended', color: 'default' },
}

const clicksFormat = new Intl.NumberFormat('en-IN')

const titleOf = ({ title }: Ad) => title

/** Latest start first. */
const byNewest = (a: Ad, b: Ad) => b.startDate.localeCompare(a.startDate) || b.createdAt.localeCompare(a.createdAt)

/** The screens an ad shows on, each once, e.g. "Home, Trends". */
const screensOf = ({ positions }: Ad) => [...new Set(positions.map(screenOf))].join(', ')

export default function AdsPage() {
  const notify = useNotify()
  const ads = useAsyncData(listAds)
  const categories = useAsyncData(listCategories)
  const sources = [ads, categories]
  const today = todayISO()

  // The type filter is in the address, so a filtered list can be shared or bookmarked.
  const [params, setParams] = useSearchParams()
  const typeParam = params.get('type')
  const typeFilter = typeParam === 'image' || typeParam === 'sponsored' ? typeParam : ALL_TYPES

  const categoryName = useMemo(() => new Map((categories.data ?? []).map(({ id, name }) => [id, name])), [categories.data])

  const searchText = useCallback(
    (ad: Ad) =>
      `${ad.title} ${ad.badge} ${ad.subtitle} ${ad.alt} ${ad.url} ${categoryName.get(ad.categoryId ?? '') ?? ''} ${screensOf(ad)}`,
    [categoryName],
  )

  const ofType = useMemo(
    () => ads.data && ads.data.filter(({ type }) => typeFilter === ALL_TYPES || type === typeFilter).sort(byNewest),
    [ads.data, typeFilter],
  )
  const { search, setSearch, status, setStatus, filtered } = useRecordFilters(ofType, searchText)
  const { changeStatus, pending } = useStatusChange(setAdStatus, ads.setData, 'Ad', titleOf)
  const dialog = useFormDialog<Ad>()

  const totalClicks = useMemo(() => filtered.reduce((total, { clicks }) => total + clicks, 0), [filtered])

  const saved = (ad: Ad, added: boolean) => {
    ads.setData((rows) => (added ? [ad, ...(rows ?? [])] : (rows ?? []).map((row) => (row.id === ad.id ? ad : row))))
    dialog.close()
    notify(added ? `Ad "${ad.title}" added.` : `Ad "${ad.title}" saved.`)
  }

  const columns: AppTableColumn<Ad>[] = [
    { id: 'ad', label: 'Ad', wrap: true, render: (row) => <AdThumb ad={row} /> },
    {
      id: 'type',
      label: 'Display',
      render: (row) => <AppChip label={adTypeLabels[row.type]} color={row.type === 'image' ? 'primary' : 'secondary'} variant="outlined" />,
    },
    {
      id: 'positions',
      label: 'Shown on',
      wrap: true,
      render: (row) => (
        <AppTypography variant="body2" sx={adsPageStyles.positions}>
          {screensOf(row)}
          <AppTypography variant="caption" color="text.secondary" component="span" sx={adsPageStyles.count}>
            {row.positions.length} {row.positions.length === 1 ? 'place' : 'places'}
          </AppTypography>
        </AppTypography>
      ),
    },
    {
      id: 'opens',
      label: 'Opens',
      wrap: true,
      render: (row) =>
        row.categoryId ? (
          (categoryName.get(row.categoryId) ?? 'Removed category')
        ) : (
          <Link href={row.url} target="_blank" rel="noopener noreferrer" aria-label={`${row.url} (opens in a new tab)`}>
            Web page
          </Link>
        ),
    },
    { id: 'start', label: 'Start Date', render: (row) => formatDay(row.startDate) },
    {
      id: 'end',
      label: 'End Date',
      render: (row) =>
        row.endDate ? (
          formatDay(row.endDate)
        ) : (
          <AppTypography variant="body2" color="text.secondary" component="span">
            No end date
          </AppTypography>
        ),
    },
    {
      id: 'schedule',
      label: 'Running',
      render: (row) => {
        const { label, color } = scheduleChip[adSchedule(row, today)]
        return <AppChip label={label} color={color} />
      },
    },
    {
      id: 'clicks',
      label: 'Clicks',
      align: 'right',
      render: (row) => (
        <AppTypography variant="body2" component="span" sx={adsPageStyles.clicks}>
          {clicksFormat.format(row.clicks)}
        </AppTypography>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: (row) => (
        <StatusSwitch status={row.status} name={row.title} disabled={pending.has(row.id)} onChange={(next) => changeStatus(row, next)} />
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      align: 'right',
      render: (row) => (
        <AppIconButton label={`Edit "${row.title}"`} color="primary" onClick={() => dialog.openEdit(row)}>
          <EditOutlinedIcon />
        </AppIconButton>
      ),
    },
  ]

  const ready = sources.every(({ data }) => data !== null)

  return (
    <>
      <PageHeader
        title="Ads List"
        subtitle="Image ads and sponsored ads, where they show in the app, the days they run and how often they are clicked."
        actions={
          <AppButton startIcon={<AddIcon />} onClick={dialog.openAdd} disabled={!ready}>
            Add Ad
          </AppButton>
        }
      />
      <ListState
        loading={sources.some(({ loading }) => loading)}
        error={sources.find(({ error }) => error)?.error ?? null}
        ready={ready}
        onRetry={() => sources.forEach(({ reload }) => reload())}
        what="the ads"
      >
        <AppCard sx={styles.card}>
          <RecordFilters
            searchLabel="Search ads, links and screens"
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
            shown={filtered.length}
            total={ofType?.length ?? 0}
          >
            <AppSelect
              label="Display"
              size="small"
              value={typeFilter}
              options={typeFilterOptions}
              onChange={(value) => setParams(value === ALL_TYPES ? {} : { type: value }, { replace: true })}
              sx={styles.filter}
            />
          </RecordFilters>
          <AppTable
            label="Ads"
            columns={columns}
            rows={filtered}
            getRowKey={(row) => row.id}
            pageSize={10}
            emptyMessage={ofType?.length ? 'No ads match the search.' : 'No ads here yet. Add the first one.'}
          />
          <AppTypography variant="caption" color="text.secondary" component="p" sx={adsPageStyles.total}>
            {clicksFormat.format(totalClicks)} clicks on the ads shown.
          </AppTypography>
        </AppCard>
      </ListState>
      <AdFormDialog
        key={dialog.key}
        open={dialog.open}
        ad={dialog.editing}
        categories={categories.data ?? []}
        onClose={dialog.close}
        onSaved={saved}
      />
    </>
  )
}
