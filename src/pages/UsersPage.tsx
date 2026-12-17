import AddIcon from '@mui/icons-material/Add'
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import { useCallback, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { AppButton } from '@/components/common/AppButton'
import { AppCard } from '@/components/common/AppCard'
import { AppConfirmDialog } from '@/components/common/AppConfirmDialog'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTable } from '@/components/common/AppTable'
import type { AppTableColumn } from '@/components/common/AppTable'
import { AppTypography } from '@/components/common/AppTypography'
import { ListState } from '@/components/common/ListState'
import { RecordFilters } from '@/components/common/RecordFilters'
import { StatusSwitch } from '@/components/common/StatusSwitch'
import { PageHeader } from '@/components/layout/PageHeader'
import { UserFormDialog } from '@/features/users/components/UserFormDialog'
import { useAsyncData } from '@/hooks/useAsyncData'
import { useAuth } from '@/hooks/useAuth'
import { useFormDialog } from '@/hooks/useFormDialog'
import { useNotify } from '@/hooks/useNotify'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import type { StatusFilter } from '@/hooks/useRecordFilters'
import { useStatusChange } from '@/hooks/useStatusChange'
import type { User } from '@/interfaces/user'
import { userRoleLabels } from '@/interfaces/user'
import { deleteUser, listUsers, setUserStatus } from '@/services/userService'
import { listPageStyles as styles } from '@/theme/styles'
import { formatDate } from '@/utils/format'

const PAGE_SIZE = 10

const roleColors = { superadmin: 'primary', admin: 'info' } as const

export default function UsersPage() {
  const notify = useNotify()
  // The API searches, filters and pages; a new search or filter starts again at the first page.
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [page, setPage] = useState(0)
  const [limit, setLimit] = useState(PAGE_SIZE)
  const query = useDebouncedValue(search)
  const load = useCallback(
    (signal: AbortSignal) => listUsers({ page, limit, search: query, status }, signal),
    [page, limit, query, status],
  )
  const users = useAsyncData(load)
  const rows = users.data?.rows ?? []
  const total = users.data?.total ?? 0
  const filtering = query.trim() !== '' || status !== 'all'

  // The status switches change rows of the page on screen.
  const { setData } = users
  const setRows = useCallback<Dispatch<SetStateAction<User[] | null>>>(
    (next) =>
      setData((current) => {
        if (!current) return current
        const changed = typeof next === 'function' ? next(current.rows) : next
        return changed ? { ...current, rows: changed } : current
      }),
    [setData],
  )
  const { changeStatus, pending } = useStatusChange(setUserStatus, setRows, 'User')
  const dialog = useFormDialog<User>()
  const { user: signedIn } = useAuth()
  const [deleting, setDeleting] = useState<User | null>(null)

  const removeUser = async (user: User) => {
    await deleteUser(user.id)
    // The last row of a later page: go back a page.
    if (rows.length === 1 && page > 0) setPage(page - 1)
    else users.reload()
    setDeleting(null)
    notify(`User "${user.name}" deleted.`)
  }

  const saved = (user: User, added: boolean) => {
    // A new user is the newest, so it shows first on the first page.
    if (!added) setRows((current) => current?.map((row) => (row.id === user.id ? user : row)) ?? current)
    else if (page === 0) users.reload()
    else setPage(0)
    dialog.close()
    notify(added ? `User "${user.name}" added.` : `User "${user.name}" saved.`)
  }

  const columns: AppTableColumn<User>[] = [
    {
      id: 'name',
      label: 'Name',
      render: (row) => (
        <>
          <AppTypography variant="subtitle2">{row.name}</AppTypography>
          <AppTypography variant="caption" color="text.secondary">
            {row.email}
          </AppTypography>
        </>
      ),
    },
    { id: 'phone', label: 'Mobile', render: (row) => row.phone },
    {
      id: 'role',
      label: 'Role',
      render: (row) => <Chip label={userRoleLabels[row.role]} size="small" color={roleColors[row.role]} variant="outlined" />,
    },
    { id: 'joined', label: 'Joined', render: (row) => formatDate(row.createdAt) },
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
    {
      id: 'actions',
      label: 'Actions',
      align: 'right',
      render: (row) => (
        <Box sx={styles.rowActions}>
          <AppIconButton label={`Edit ${row.name}`} color="primary" onClick={() => dialog.openEdit(row)}>
            <EditOutlinedIcon />
          </AppIconButton>
          {/* Admins cannot delete their own account. */}
          {row.id !== signedIn?.id && (
            <AppIconButton label={`Delete ${row.name}`} color="error" onClick={() => setDeleting(row)}>
              <DeleteOutlineOutlinedIcon />
            </AppIconButton>
          )}
        </Box>
      ),
    },
  ]

  return (
    <>
      <PageHeader
        title="Manage Users"
        subtitle="Add, edit, delete and switch user accounts on or off. Inactive users cannot sign in."
        actions={
          <AppButton startIcon={<AddIcon />} onClick={dialog.openAdd}>
            Add User
          </AppButton>
        }
      />
      <ListState loading={users.loading} error={users.error} ready={users.data !== null} onRetry={users.reload} what="the users">
        <AppCard sx={styles.card}>
          <RecordFilters
            searchLabel="Search by name, email or mobile"
            search={search}
            onSearchChange={(value) => {
              setSearch(value)
              setPage(0)
            }}
            status={status}
            onStatusChange={(value) => {
              setStatus(value)
              setPage(0)
            }}
            shown={total}
            total={total}
            summary={users.loading ? 'Loading…' : filtering ? `${total} found` : `${total} in all`}
          />
          <AppTable
            label="Users"
            columns={columns}
            rows={rows}
            getRowKey={(row) => row.id}
            serverPaging={{
              count: total,
              page,
              rowsPerPage: limit,
              onPageChange: setPage,
              onRowsPerPageChange: (next) => {
                setLimit(next)
                setPage(0)
              },
            }}
            emptyMessage={filtering ? 'No users match the search.' : 'No users yet. Add the first one.'}
          />
        </AppCard>
      </ListState>
      <UserFormDialog key={dialog.key} open={dialog.open} user={dialog.editing} onClose={dialog.close} onSaved={saved} />
      <AppConfirmDialog
        key={deleting?.id ?? 'none'}
        open={deleting !== null}
        title="Delete user?"
        message={
          deleting && (
            <>
              <strong>{deleting.name}</strong> ({deleting.email}) will be deleted and signed out. This cannot be undone. To
              stop them signing in but keep the account, switch it off instead.
            </>
          )
        }
        confirmLabel="Delete"
        danger
        onClose={() => setDeleting(null)}
        onConfirm={() => (deleting ? removeUser(deleting) : Promise.resolve())}
      />
    </>
  )
}
