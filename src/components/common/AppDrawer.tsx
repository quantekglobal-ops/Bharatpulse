import CloseIcon from '@mui/icons-material/Close'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import Stack from '@mui/material/Stack'
import { useId } from 'react'
import type { ReactNode } from 'react'
import { appDrawerStyles as styles } from '@/theme/styles'
import { AppIconButton } from './AppIconButton'
import { AppTypography } from './AppTypography'

interface AppDrawerProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

export function AppDrawer({ open, title, onClose, children }: AppDrawerProps) {
  const titleId = useId()
  return (
    <Drawer
      open={open}
      onClose={onClose}
      slotProps={{
        paper: { 'aria-labelledby': titleId, sx: styles.paper },
      }}
    >
      <Stack direction="row" sx={styles.header}>
        <AppTypography id={titleId} variant="h6" component="h2">
          {title}
        </AppTypography>
        <AppIconButton label="Close" onClick={onClose}>
          <CloseIcon />
        </AppIconButton>
      </Stack>
      <Box sx={styles.body}>{children}</Box>
    </Drawer>
  )
}
