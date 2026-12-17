import Tooltip from '@mui/material/Tooltip'
import type { TooltipProps } from '@mui/material/Tooltip'

export function AppTooltip({ enterDelay = 400, ...props }: TooltipProps) {
  return <Tooltip enterDelay={enterDelay} disableInteractive describeChild {...props} />
}
