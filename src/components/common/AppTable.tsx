import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import type { TableCellProps } from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import type { ReactNode } from 'react'

export interface AppTableColumn<Row> {
  id: string
  label: string
  align?: TableCellProps['align']
  render: (row: Row) => ReactNode
  /** Lets long text wrap instead of widening the table. */
  wrap?: boolean
}

interface AppTableProps<Row> {
  /** Accessible name of the table. */
  label: string
  columns: AppTableColumn<Row>[]
  rows: Row[]
  getRowKey: (row: Row) => string
  isHighlighted?: (row: Row) => boolean
}

export function AppTable<Row>({
  label,
  columns,
  rows,
  getRowKey,
  isHighlighted,
}: AppTableProps<Row>) {
  return (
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
          {rows.map((row) => (
            <TableRow
              key={getRowKey(row)}
              hover
              sx={{
                '&:last-of-type td': { border: 0 },
                ...(isHighlighted?.(row) && { bgcolor: 'secondary.light' }),
              }}
            >
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  sx={column.wrap ? { minWidth: 288 } : undefined}
                >
                  {column.render(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
