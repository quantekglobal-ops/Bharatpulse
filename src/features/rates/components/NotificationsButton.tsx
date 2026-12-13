import NotificationsIcon from '@mui/icons-material/Notifications'
import { useState } from 'react'
import { AppDialog } from '@/components/common/AppDialog'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTypography } from '@/components/common/AppTypography'
import { broadcast } from '@/data/broadcast'

export function NotificationsButton() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <AppIconButton label="Notifications" onClick={() => setOpen(true)}>
        <NotificationsIcon />
      </AppIconButton>
      <AppDialog open={open} title="Notifications" onClose={() => setOpen(false)}>
        <AppTypography variant="caption" color="text.secondary">
          {broadcast.dateLabel}
        </AppTypography>
        <AppTypography variant="body1">{broadcast.message}</AppTypography>
      </AppDialog>
    </>
  )
}
