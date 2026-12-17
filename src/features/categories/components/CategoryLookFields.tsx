import Autocomplete from '@mui/material/Autocomplete'
import Box from '@mui/material/Box'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import { AppTextField } from '@/components/common/AppTextField'
import { AppTypography } from '@/components/common/AppTypography'
import { CATEGORY_COLORS, CATEGORY_ICON_CODES, categoryLook } from '@/constants/categoryIcons'
import { MAX_LENGTH } from '@/constants/validation'
import { tones } from '@/theme/tones'
import { categoryLookFieldsStyles as styles } from '@/theme/styles'
import { CategoryIconBadge } from './CategoryIconBadge'

interface CategoryLookFieldsProps {
  name: string
  icon: string
  color: string
  onIconChange: (icon: string) => void
  onColorChange: (color: string) => void
  iconError?: string
  disabled?: boolean
}

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

/**
 * The category's icon code and icon colour, with a preview of how the app's tile will look.
 * The code can be typed or picked from the icons the main app can show.
 */
export function CategoryLookFields({
  name,
  icon,
  color,
  onIconChange,
  onColorChange,
  iconError,
  disabled = false,
}: CategoryLookFieldsProps) {
  return (
    <Stack spacing={1.5}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={styles.row}>
        <Autocomplete
          freeSolo
          autoHighlight
          options={CATEGORY_ICON_CODES}
          inputValue={icon}
          onInputChange={(_event, value) => onIconChange(value)}
          disabled={disabled}
          sx={styles.icon}
          renderOption={({ key, ...props }, option) => (
            <Box component="li" key={key} {...props}>
              <Stack direction="row" spacing={1.5} sx={styles.option}>
                <CategoryIconBadge icon={option} color={color} />
                <AppTypography variant="body2" component="span" sx={styles.code}>
                  {option}
                </AppTypography>
              </Stack>
            </Box>
          )}
          renderInput={(params) => (
            <AppTextField
              {...params}
              label="Icon code"
              required
              error={Boolean(iconError)}
              helperText={iconError ?? 'Type the code or pick one, e.g. LocalGasStation.'}
              slotProps={{
                ...params.slotProps,
                htmlInput: { ...params.slotProps.htmlInput, maxLength: MAX_LENGTH.icon, spellCheck: false },
              }}
            />
          )}
        />
        <AppTextField
          select
          label="Icon colour"
          required
          value={color}
          onChange={(event) => onColorChange(event.target.value)}
          disabled={disabled}
          sx={styles.color}
        >
          {CATEGORY_COLORS.map((tone) => (
            <MenuItem key={tone} value={tone}>
              <Stack direction="row" spacing={1.25} sx={styles.option}>
                <Box component="span" aria-hidden sx={[styles.swatch, { bgcolor: tones[tone].main }]} />
                <span>{capitalise(tone)}</span>
              </Stack>
            </MenuItem>
          ))}
        </AppTextField>
      </Stack>
      <Stack direction="row" spacing={1.5} sx={styles.preview}>
        <CategoryIconBadge icon={icon.trim()} color={color} />
        <Box>
          <AppTypography variant="subtitle2" component="p" color={categoryLook({ icon, color }).tone.dark}>
            {name.trim() || 'Category name'}
          </AppTypography>
          <AppTypography variant="caption" color="text.secondary" component="p">
            Preview of the icon in the app
          </AppTypography>
        </Box>
      </Stack>
    </Stack>
  )
}
