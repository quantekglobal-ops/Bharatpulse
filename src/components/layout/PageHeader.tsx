import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import type { SvgIconComponent } from '@mui/icons-material'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import type { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AppIconButton } from '@/components/common/AppIconButton'
import { AppTypography } from '@/components/common/AppTypography'
import { ScrollControl } from '@/components/layout/ScrollControl'
import { pageHeaderStyles as styles } from '@/theme/styles'

interface PageHeaderProps {
  title: string
  subtitle?: string
  /** Large faint icon behind the title. */
  Decoration?: SvgIconComponent
  /** Where Back goes when the page was opened directly. Leave out to hide Back. */
  backTo?: string
  actions?: ReactNode
  children?: ReactNode
  /**
   * Shows the page scrolling button: after `children` when there are any, otherwise at the end of the title row.
   * Turn off where the page has it elsewhere.
   */
  scrollControl?: boolean
}

/** Slim title strip of a page, below the SiteHeader. */
export function PageHeader({
  title,
  subtitle,
  Decoration,
  backTo,
  actions,
  children,
  scrollControl = true,
}: PageHeaderProps) {
  const navigate = useNavigate()
  const { key } = useLocation()
  const goBack = () => (key === 'default' ? navigate(backTo!) : navigate(-1))

  return (
    <Box sx={styles.root}>
      {Decoration && <Decoration aria-hidden sx={styles.decoration(Boolean(children))} />}
      <Container sx={styles.content(Boolean(children))}>
        <Stack direction="row" spacing={1} sx={styles.titleRow}>
          {backTo && (
            <AppIconButton label="Back" edge="start" onClick={goBack}>
              <ArrowBackIcon />
            </AppIconButton>
          )}
          <Stack direction="row" sx={styles.titles}>
            <AppTypography variant="h5" component="h1" sx={styles.title}>
              {title}
            </AppTypography>
            {subtitle && (
              <AppTypography variant="body2" sx={styles.subtitle}>
                {subtitle}
              </AppTypography>
            )}
          </Stack>
          {actions}
          {scrollControl && !children && <ScrollControl inline />}
        </Stack>
        {/* With controls such as drop-downs, the scrolling button comes right after them. */}
        {children && (
          <Box sx={styles.extra}>
            <Box sx={styles.extraContent}>{children}</Box>
            {scrollControl && <ScrollControl inline />}
          </Box>
        )}
      </Container>
    </Box>
  )
}
