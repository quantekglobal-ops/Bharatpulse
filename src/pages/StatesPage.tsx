import AddIcon from '@mui/icons-material/Add'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import Link from '@mui/material/Link'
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
import { StateFormDialog } from '@/features/states/components/StateFormDialog'
import { useAsyncData } from '@/hooks/useAsyncData'
import { useFormDialog } from '@/hooks/useFormDialog'
import { useNotify } from '@/hooks/useNotify'
import { useRecordFilters } from '@/hooks/useRecordFilters'
import { useStatusChange } from '@/hooks/useStatusChange'
import type { State } from '@/interfaces/location'
import { listCities } from '@/services/cityService'
import { listStates, setStateStatus } from '@/services/stateService'
import { listPageStyles as styles } from '@/theme/styles'
import { formatDate } from '@/utils/format'

const searchText = ({ name, slug }: State) => `${name} ${slug}`

export default function StatesPage() {
  const notify = useNotify()
  const states = useAsyncData(listStates)
  // Only for the number of cities in each.
  const cities = useAsyncData(listCities)
  const { search, setSearch, status, setStatus, filtered } = useRecordFilters(states.data, searchText)
  const { changeStatus, pending } = useStatusChange(setStateStatus, states.setData, 'State')
  const dialog = useFormDialog<State>()

  const cityCount = useMemo(() => {
    const counts = new Map<string, number>()
    cities.data?.forEach(({ stateId }) => counts.set(stateId, (counts.get(stateId) ?? 0) + 1))
    return counts
  }, [cities.data])

  const saved = (state: State, added: boolean) => {
    states.setData((rows) => (added ? [state, ...(rows ?? [])] : (rows ?? []).map((row) => (row.id === state.id ? state : row))))
    dialog.close()
    notify(added ? `State "${state.name}" added.` : `State "${state.name}" saved.`)
  }

  const columns: AppTableColumn<State>[] = [
    { id: 'name', label: 'Name', render: (row) => <AppTypography variant="subtitle2">{row.name}</AppTypography> },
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
      id: 'cities',
      label: 'Cities',
      align: 'right',
      render: (row) =>
        cities.data ? (
          <Link
            component={RouterLink}
            to={`${routes.cities}?state=${encodeURIComponent(row.id)}`}
            aria-label={`${cityCount.get(row.id) ?? 0} cities in ${row.name}`}
          >
            {cityCount.get(row.id) ?? 0}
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
        title="Manage States"
        subtitle="Add, edit and switch states on or off. Inactive states are hidden from the app."
        actions={
          <AppButton startIcon={<AddIcon />} onClick={dialog.openAdd}>
            Add State
          </AppButton>
        }
      />
      <ListState loading={states.loading} error={states.error} ready={states.data !== null} onRetry={states.reload} what="the states">
        <AppCard sx={styles.card}>
          <RecordFilters
            searchLabel="Search states"
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={setStatus}
            shown={filtered.length}
            total={states.data?.length ?? 0}
          />
          <AppTable
            label="States"
            columns={columns}
            rows={filtered}
            getRowKey={(row) => row.id}
            pageSize={10}
            emptyMessage={states.data?.length ? 'No states match the search.' : 'No states yet. Add the first one.'}
          />
        </AppCard>
      </ListState>
      <StateFormDialog key={dialog.key} open={dialog.open} state={dialog.editing} onClose={dialog.close} onSaved={saved} />
    </>
  )
}
