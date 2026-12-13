import Box from '@mui/material/Box'
import type { Category, RecordRow } from '@/types/category'
import { RecordCard } from './RecordCard'
import { RecordTable } from './RecordTable'

export type ViewMode = 'cards' | 'table'

interface RecordListProps {
  category: Category
  rows: RecordRow[]
  view?: ViewMode
  onlyColumn?: string
}

/** Stacked cards on phones; a card grid or, if chosen, a real table at md+. */
export function RecordList({ category, rows, view = 'cards', onlyColumn }: RecordListProps) {
  const isTable = view === 'table'

  return (
    <>
      {isTable && (
        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <RecordTable category={category} rows={rows} onlyColumn={onlyColumn} />
        </Box>
      )}
      <Box
        component="ul"
        sx={{
          display: { xs: 'block', md: isTable ? 'none' : 'grid' },
          gridTemplateColumns: { md: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))', xl: 'repeat(4, minmax(0, 1fr))' },
          gap: 1.5,
          p: { md: 2 },
          '& > li + li': { borderTop: { xs: 1, md: 0 }, borderColor: { xs: 'divider' } },
        }}
      >
        {rows.map((row) => (
          <li key={row.id}>
            <RecordCard category={category} row={row} onlyColumn={onlyColumn} />
          </li>
        ))}
      </Box>
    </>
  )
}
