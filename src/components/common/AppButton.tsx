import Button from '@mui/material/Button'
import type { ButtonProps } from '@mui/material/Button'
import { Link } from 'react-router-dom'

export interface AppButtonProps extends ButtonProps {
  /** Renders the button as a link to this route. */
  to?: string
}

export function AppButton({ to, variant = 'contained', ...props }: AppButtonProps) {
  const link = to ? { component: Link, to } : {}
  return <Button variant={variant} {...link} {...props} />
}
