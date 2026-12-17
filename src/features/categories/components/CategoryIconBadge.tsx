import Box from '@mui/material/Box'
import { categoryLook } from '@/constants/categoryIcons'
import { categoryIconStyles as styles } from '@/theme/styles'

interface CategoryIconBadgeProps {
  icon: string
  color: string
}

/** A category's icon on its soft colour, as the main app shows it. Unknown codes show the default icon. */
export function CategoryIconBadge({ icon, color }: CategoryIconBadgeProps) {
  const { Icon, tone } = categoryLook({ icon, color })
  return (
    <Box component="span" aria-hidden sx={[styles.badge, { bgcolor: tone.soft, color: tone.main }]}>
      <Icon />
    </Box>
  )
}
