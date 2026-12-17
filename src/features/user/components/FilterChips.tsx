import Stack from '@mui/material/Stack'
import { AppChip } from '@/components/common/AppChip'
import { filterChipsStyles as styles } from '@/theme/styles'
import type { Category } from '@/types/category'

interface FilterChipsProps {
  category: Category
  value: string | null
  onChange: (value: string | null) => void
}

export function FilterChips({ category: { filter, columns }, value, onChange }: FilterChipsProps) {
  if (!filter) return null
  const labelFor = (option: string) =>
    filter.kind === 'row'
      ? option
      : (columns.find((column) => column.key === option)?.metric ?? option)

  return (
    <Stack
      direction="row"
      spacing={0.75}
      role="group"
      aria-label="Filter"
      sx={styles.root}
    >
      <AppChip label="All Values" selected={value === null} onClick={() => onChange(null)} sx={styles.chip} />
      {filter.options.map((option) => (
        <AppChip
          key={option}
          label={labelFor(option)}
          selected={value === option}
          onClick={() => onChange(option)}
          sx={styles.chip}
        />
      ))}
    </Stack>
  )
}
