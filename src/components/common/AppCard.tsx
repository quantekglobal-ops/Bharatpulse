import Card from '@mui/material/Card'
import type { CardProps } from '@mui/material/Card'
import type { ElementType } from 'react'

export interface AppCardProps extends CardProps {
  component?: ElementType
}

export function AppCard({ component = 'section', ...props }: AppCardProps) {
  return <Card component={component} {...props} />
}
