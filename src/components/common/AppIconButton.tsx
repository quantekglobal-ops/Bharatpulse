import IconButton from '@mui/material/IconButton'
import type { IconButtonProps } from '@mui/material/IconButton'
import { AppTooltip } from './AppTooltip'

export interface AppIconButtonProps extends IconButtonProps {
  /** Accessible name, also shown as a tooltip. */
  label: string
}

export function AppIconButton({ label, ...props }: AppIconButtonProps) {
  return (
    <AppTooltip title={label}>
      {/* The span keeps the tooltip working while the button is disabled. */}
      <span>
        <IconButton aria-label={label} color="inherit" {...props} />
      </span>
    </AppTooltip>
  )
}
