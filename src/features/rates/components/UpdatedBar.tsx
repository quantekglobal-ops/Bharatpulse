import InfoIcon from '@mui/icons-material/Info'
import RefreshIcon from '@mui/icons-material/Refresh'
import Stack from '@mui/material/Stack'
import type { UseQueryResult } from '@tanstack/react-query'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTypography } from '@/components/common/AppTypography'
import { useNotify } from '@/hooks/useNotify'
import { updatedBarStyles as styles } from '@/theme/styles'
import { formatDate, formatTime } from '@/utils/date'

interface UpdatedBarProps {
  updatedAt: string
  query: UseQueryResult<unknown>
}

/** When the rates were last updated, with a refresh button. */
export function UpdatedBar({ updatedAt, query }: UpdatedBarProps) {
  const notify = useNotify()

  const refresh = async () => {
    const { isError } = await query.refetch()
    if (isError) notify('Something went wrong. Please try again.', 'error')
    else notify('Rates are up to date.')
  }

  return (
    <Stack direction="row" spacing={1} sx={styles.root}>
      <InfoIcon aria-hidden color="primary" fontSize="small" />
      <AppTypography variant="caption" sx={styles.text}>
        {`Last updated: ${formatDate(updatedAt)} · ${formatTime(updatedAt)}`}
      </AppTypography>
      <AppIconButton
        label="Refresh"
        color="primary"
        loading={query.isFetching}
        onClick={() => void refresh()}
      >
        <RefreshIcon />
      </AppIconButton>
    </Stack>
  )
}
