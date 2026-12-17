import Stack from '@mui/material/Stack'
import { AppChip } from '@/components/common/AppChip'
import { AppTooltip } from '@/components/common/AppTooltip'
import { AppTypography } from '@/components/common/AppTypography'
import { placeholderHints } from '@/constants/seoPages'
import type { SeoPlaceholder } from '@/constants/seoPages'
import { placeholderChipsStyles as styles } from '@/theme/styles'

interface PlaceholderChipsProps {
  placeholders: readonly SeoPlaceholder[]
  /** Puts the placeholder in the field last typed in. */
  onInsert: (placeholder: SeoPlaceholder) => void
  disabled?: boolean
}

/** The placeholders a page can fill, as buttons that add one to the field being written. */
export function PlaceholderChips({ placeholders, onInsert, disabled = false }: PlaceholderChipsProps) {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={styles.root}>
      <AppTypography variant="body2" color="text.secondary" component="span">
        Insert:
      </AppTypography>
      {placeholders.map((name) => (
        <AppTooltip key={name} title={`Becomes ${placeholderHints[name]}`}>
          <AppChip
            label={`{${name}}`}
            variant="outlined"
            color="primary"
            clickable
            disabled={disabled}
            onClick={() => onInsert(name)}
            aria-label={`Insert {${name}}: becomes ${placeholderHints[name]}`}
            sx={styles.chip}
          />
        </AppTooltip>
      ))}
    </Stack>
  )
}
