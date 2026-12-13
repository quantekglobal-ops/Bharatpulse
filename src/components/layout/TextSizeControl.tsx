import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import Stack from '@mui/material/Stack'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTypography } from '@/components/common/AppTypography'
import { textScales } from '@/constants/textScale'
import { useAppDispatch, useAppSelector } from '@/hooks/useStore'
import { setTextScale } from '@/store/preferencesSlice'

/** Makes the text of the whole app smaller or larger. */
export function TextSizeControl() {
  const scale = useAppSelector(({ preferences }) => preferences.textScale)
  const dispatch = useAppDispatch()

  const index = textScales.indexOf(scale)
  const step = (by: -1 | 1) => dispatch(setTextScale(textScales[index + by]))

  return (
    <Stack
      direction="row"
      role="group"
      aria-label={`Text size: ${scale}%`}
      sx={{
        alignItems: 'center',
        flexShrink: 0,
        border: 1,
        borderColor: 'currentcolor',
        borderRadius: 6,
        '& .MuiIconButton-root': { minWidth: { xs: 28, sm: 36 }, minHeight: 36, p: 0.25 },
        '& .MuiIconButton-root.Mui-disabled': { color: 'inherit', opacity: 0.5 },
      }}
    >
      <AppIconButton label="Decrease text size" size="small" disabled={index === 0} onClick={() => step(-1)}>
        <RemoveIcon fontSize="small" />
      </AppIconButton>
      <AppTypography variant="h6" component="span" aria-hidden translate="no">
        A
      </AppTypography>
      <AppIconButton
        label="Increase text size"
        size="small"
        disabled={index === textScales.length - 1}
        onClick={() => step(1)}
      >
        <AddIcon fontSize="small" />
      </AppIconButton>
    </Stack>
  )
}
