import CloseIcon from '@mui/icons-material/Close'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import Stack from '@mui/material/Stack'
import { useId } from 'react'
import type { ReactNode } from 'react'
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
        paper: { 'aria-labelledby': titleId, sx: { width: '85%', maxWidth: 320, borderRadius: 0 } },
      }}
    >
      <Stack
        direction="row"
        sx={{ alignItems: 'center', justifyContent: 'space-between', pl: 2, pr: 1, py: 1, borderBottom: 1, borderColor: 'divider' }}
      >
        <AppTypography id={titleId} variant="h6" component="h2">
          {title}
        </AppTypography>
        <AppIconButton label="Close" onClick={onClose}>
          <CloseIcon />
        </AppIconButton>
      </Stack>
      <Box sx={{ overflowY: 'auto', p: 1.5 }}>{children}</Box>
    </Drawer>
  )
}
