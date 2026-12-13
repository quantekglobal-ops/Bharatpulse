import ButtonBase from '@mui/material/ButtonBase'
import { Link } from 'react-router-dom'
import { AppChip } from '@/components/common/AppChip'
import { AppTypography } from '@/components/common/AppTypography'

interface FeedSectionHeaderProps {
  title: string
  count: number
  to: string
}

/** Bar above one category in a combined list; opens the category. */
export function FeedSectionHeader({ title, count, to }: FeedSectionHeaderProps) {
  return (
    <ButtonBase
      component={Link}
      to={to}
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        minHeight: 44,
        px: 2,
        bgcolor: 'primary.light',
        '&:hover': { color: 'primary.main' },
      }}
    >
      <AppTypography variant="subtitle1" component="h3">
        {title}
      </AppTypography>
      <AppChip label={`${count} items`} />
    </ButtonBase>
  )
}
