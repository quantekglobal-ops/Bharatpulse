import Box from '@mui/material/Box'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import { useLocation, useNavigate } from 'react-router-dom'
import { AppAlert } from '@/components/common/AppAlert'
import { AppCard } from '@/components/common/AppCard'
import { AppTypography } from '@/components/common/AppTypography'
import { APP_NAME, BRAND_NAME, LOGO_FULL_SRC } from '@/constants/app'
import { routes } from '@/constants/routes'
import { LoginForm } from '@/features/auth/components/LoginForm'
import { useAuth } from '@/hooks/useAuth'
import type { LoginCredentials } from '@/interfaces/auth'
import { loginPageStyles as styles } from '@/theme/styles'

/** Where the admin was going before being sent to sign in. */
function returnPath(state: unknown): string {
  const from = (state as { from?: unknown } | null)?.from
  return typeof from === 'string' && from !== routes.login ? from : routes.dashboard
}

export default function LoginPage() {
  const { login, notice } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const signIn = async (credentials: LoginCredentials) => {
    await login(credentials)
    navigate(returnPath(location.state), { replace: true })
  }

  return (
    <Box component="main" sx={styles.root}>
      <AppCard sx={styles.card}>
        <CardContent sx={styles.content}>
          <Stack spacing={1} sx={styles.heading}>
            <Box component="img" src={LOGO_FULL_SRC} alt={BRAND_NAME} sx={styles.logo} />
            <AppTypography variant="h5" component="h1">
              {APP_NAME}
            </AppTypography>
            <AppTypography variant="body2" color="text.secondary">
              Sign in to manage prices, categories and ads.
            </AppTypography>
          </Stack>
          {notice && (
            <AppAlert severity="warning" role="status" sx={styles.notice}>
              {notice}
            </AppAlert>
          )}
          {/* {USE_MOCK_API && import.meta.env.DEV && (
            <AppAlert severity="info" sx={styles.notice}>
              Demo mode: sign in with the admin email and password in .env.local.
            </AppAlert>
          )} */}
          <LoginForm onSubmit={signIn} />
        </CardContent>
      </AppCard>
    </Box>
  )
}
