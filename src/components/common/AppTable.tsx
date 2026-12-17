import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import type { TableCellProps } from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TablePagination from '@mui/material/TablePagination'
import TableRow from '@mui/material/TableRow'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { appTableStyles as styles } from '@/theme/styles'
import { AppTypography } from './AppTypography'

export interface AppTableColumn<Row> {
  id: string
  label: string
  align?: TableCellProps['align']
  render: (row: Row) => ReactNode
  /** Lets long text wrap instead of widening the table. */
  wrap?: boolean
}

/** Paging done by the API: `rows` is one page of `count` rows. */
export interface ServerPaging {
  count: number
  /** From 0. */
  page: number
  rowsPerPage: number
  onPageChange: (page: number) => void
  onRowsPerPageChange: (rowsPerPage: number) => void
}

interface AppTableProps<Row> {
  /** Accessible name of the table. */
  label: string
  columns: AppTableColumn<Row>[]
  rows: Row[]
  getRowKey: (row: Row) => string
  /** Shown in place of the rows when there are none. */
  emptyMessage?: string
  /** Rows on a page at first. Leave out to show every row. */
  pageSize?: number
  /** Pages the API serves, in place of `pageSize`. */
  serverPaging?: ServerPaging
}

const PAGE_SIZES = [10, 25, 50]

/** A table that scrolls sideways on small screens, with pages for long lists. */
export function AppTable<Row>({
  label,
  columns,
  rows,
  getRowKey,
  emptyMessage = 'Nothing to show.',
  pageSize,
  serverPaging,
}: AppTableProps<Row>) {
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(pageSize ?? rows.length)
  const paged = pageSize !== undefined
  // A shorter list, e.g. after a search, would leave the page past its end.
  const lastPage = Math.max(0, Math.ceil(rows.length / Math.max(rowsPerPage, 1)) - 1)
  const currentPage = Math.min(page, lastPage)
  const visible = paged && !serverPaging ? rows.slice(currentPage * rowsPerPage, (currentPage + 1) * rowsPerPage) : rows

  return (
    <>
      <TableContainer role="region" aria-label={label} tabIndex={0}>
        <Table aria-label={label}>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.id} align={column.align}>
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} sx={styles.emptyCell}>
                  <AppTypography variant="body2" color="text.secondary">
                    {emptyMessage}
                  </AppTypography>
                </TableCell>
              </TableRow>
            ) : (
              visible.map((row) => (
                <TableRow key={getRowKey(row)} hover sx={styles.row}>
                  {columns.map((column) => (
                    <TableCell key={column.id} align={column.align} sx={column.wrap ? styles.wrapCell : undefined}>
                      {column.render(row)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {serverPaging && (serverPaging.count > PAGE_SIZES[0] || serverPaging.page > 0) && (
        <TablePagination
          component="div"
          count={serverPaging.count}
          page={serverPaging.page}
          onPageChange={(_, next) => serverPaging.onPageChange(next)}
          rowsPerPage={serverPaging.rowsPerPage}
          rowsPerPageOptions={PAGE_SIZES}
          onRowsPerPageChange={(event) => serverPaging.onRowsPerPageChange(Number(event.target.value))}
        />
      )}
      {!serverPaging && paged && rows.length > PAGE_SIZES[0] && (
        <TablePagination
          component="div"
          count={rows.length}
          page={currentPage}
          onPageChange={(_, next) => setPage(next)}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={PAGE_SIZES}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(Number(event.target.value))
            setPage(0)
          }}
        />
      )}
    </>
  )
}
