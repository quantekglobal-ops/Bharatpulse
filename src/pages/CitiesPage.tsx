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
import { CityFormDialog } from '@/features/cities/components/CityFormDialog'
import { useAsyncData } from '@/hooks/useAsyncData'
import { useFormDialog } from '@/hooks/useFormDialog'
import { useNotify } from '@/hooks/useNotify'
import { useRecordFilters } from '@/hooks/useRecordFilters'
import { useStatusChange } from '@/hooks/useStatusChange'
import type { City } from '@/interfaces/location'
import { listCities, setCityStatus } from '@/services/cityService'
import { listStates } from '@/services/stateService'
import { listPageStyles as styles } from '@/theme/styles'
import { formatDate } from '@/utils/format'

const ALL_STATES = 'all'

export default function CitiesPage() {
  const notify = useNotify()
  const cities = useAsyncData(listCities)
  const states = useAsyncData(listStates)
  // The state filter is in the address, so Manage States can link to one state's cities.
  const [params, setParams] = useSearchParams()
  const stateFilter = params.get('state') ?? ALL_STATES

  const stateById = useMemo(() => new Map((states.data ?? []).map((state) => [state.id, state])), [states.data])

  const searchText = useCallback(
    ({ name, slug, stateId }: City) => `${name} ${slug} ${stateById.get(stateId)?.name ?? ''}`,
    [stateById],
  )
  const inState = useMemo(
    () => cities.data && cities.data.filter(({ stateId }) => stateFilter === ALL_STATES || stateId === stateFilter),
    [cities.data, stateFilter],
  )
  const { search, setSearch, status, setStatus, filtered } = useRecordFilters(inState, searchText)
  const { changeStatus, pending } = useStatusChange(setCityStatus, cities.setData, 'City')
  const dialog = useFormDialog<City>()

  const stateOptions = useMemo(
    () => [{ value: ALL_STATES, label: 'All states' }, ...(states.data ?? []).map(({ id, name }) => ({ value: id, label: name }))],
    [states.data],
  )

  const changeStateFilter = (value: string) => setParams(value === ALL_STATES ? {} : { state: value }, { replace: true })

  const saved = (city: City, added: boolean) => {
    cities.setData((rows) => (added ? [city, ...(rows ?? [])] : (rows ?? []).map((row) => (row.id === city.id ? city : row))))
    dialog.close()
    notify(added ? `City "${city.name}" added.` : `City "${city.name}" saved.`)
  }

  const columns: AppTableColumn<City>[] = [
    { id: 'name', label: 'Name', render: (row) => <AppTypography variant="subtitle2">{row.name}</AppTypography> },
    {
      id: 'state',
      label: 'State',
      render: (row) => {
        const state = stateById.get(row.stateId)
        if (!state) return '–'
        return (
          <>
            {state.name}
            {state.status === 'inactive' && (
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

  return (
    <>
      <PageHeader
        title="Manage Cities"
        subtitle="Add, edit and switch cities on or off. Inactive cities are hidden from the app."
        actions={
          <AppButton startIcon={<AddIcon />} onClick={dialog.openAdd} disabled={!states.data}>
            Add City
          </AppButton>
        }
      />
      <ListState
        loading={cities.loading || states.loading}
        error={cities.error ?? states.error}
        ready={cities.data !== null && states.data !== null}
        onRetry={() => {
          cities.reload()
          states.reload()
        }}
        what="the cities"
      >
        <AppCard sx={styles.card}>
          <RecordFilters
            searchLabel="Search cities"
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
            shown={filtered.length}
            total={inState?.length ?? 0}
          >
            <AppSelect
              label="State"
              size="small"
              value={stateById.has(stateFilter) ? stateFilter : ALL_STATES}
              options={stateOptions}
              onChange={changeStateFilter}
              sx={styles.filter}
            />
          </RecordFilters>
          <AppTable
            label="Cities"
            columns={columns}
            rows={filtered}
            getRowKey={(row) => row.id}
            pageSize={10}
            emptyMessage={inState?.length ? 'No cities match the search.' : 'No cities here yet. Add the first one.'}
          />
        </AppCard>
      </ListState>
      <CityFormDialog
        key={dialog.key}
        open={dialog.open}
        city={dialog.editing}
        states={states.data ?? []}
        defaultStateId={stateById.get(stateFilter)?.status === 'active' ? stateFilter : ''}
        onClose={dialog.close}
        onSaved={saved}
      />
    </>
  )
}
