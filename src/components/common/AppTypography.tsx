import Typography from '@mui/material/Typography'
import type { TypographyProps } from '@mui/material/Typography'
import type { ElementType } from 'react'

export interface AppTypographyProps extends Omit<TypographyProps, 'color'> {
  /** Theme colour path, e.g. "text.secondary" or "primary.main". */
  color?: string
  component?: ElementType
}

/** Text in one of the theme's variants. Pick another variant rather than changing size or weight. */
export function AppTypography({ color, sx, ...props }: AppTypographyProps) {
  return (
    <Typography
      sx={[
        // MUI 9 no longer resolves theme paths in Typography's own `color` prop.
        color !== undefined && { color },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...props}
    />
  )
}
