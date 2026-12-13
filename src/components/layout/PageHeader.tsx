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

interface PageHeaderProps {
  title: string
  subtitle?: string
  /** Large faint icon behind the title. */
  Decoration?: SvgIconComponent
  /** Where Back goes when the page was opened directly. Leave out to hide Back. */
  backTo?: string
  actions?: ReactNode
  children?: ReactNode
  /** Shows the page scrolling button at the end of the title row. Turn off where the page has it elsewhere. */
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
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: 'primary.contrastText',
        background: (theme) => theme.palette.gradients.header,
        borderBottom: 2,
        borderColor: 'secondary.main',
      }}
    >
      {Decoration && (
        <Decoration
          aria-hidden
          sx={{ position: 'absolute', right: { xs: 48, md: children ? '52%' : '8%' }, bottom: -16, fontSize: 72, opacity: 0.14 }}
        />
      )}
      <Container
        sx={{
          position: 'relative',
          display: { md: 'flex' },
          alignItems: 'center',
          columnGap: 4,
          py: children ? 1 : 0,
        }}
      >
        <Stack direction="row" spacing={1} sx={{ flex: 1, minWidth: 0, minHeight: 44, alignItems: 'center' }}>
          {backTo && (
            <AppIconButton label="Back" edge="start" onClick={goBack}>
              <ArrowBackIcon />
            </AppIconButton>
          )}
          <Stack
            direction="row"
            sx={{ flex: 1, minWidth: 0, flexWrap: 'wrap', alignItems: 'baseline', columnGap: 1.5, py: 0.5 }}
          >
            <AppTypography variant="h5" component="h1" sx={{ overflowWrap: 'anywhere' }}>
              {title}
            </AppTypography>
            {subtitle && (
              <AppTypography variant="body2" sx={{ opacity: 0.9 }}>
                {subtitle}
              </AppTypography>
            )}
          </Stack>
          {actions}
          {scrollControl && <ScrollControl inline />}
        </Stack>
        {children && <Box sx={{ mt: { xs: 0.5, md: 0 }, width: { md: '45%' } }}>{children}</Box>}
      </Container>
    </Box>
  )
}
