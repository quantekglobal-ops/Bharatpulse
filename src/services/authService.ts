import { DEMO_SESSION_HOURS, USE_MOCK_AUTH } from '@/constants/app'
import type { AuthSession, LoginCredentials } from '@/interfaces/auth'
import { isUserRole } from '@/interfaces/user'
import type { UserRole } from '@/interfaces/user'
import { ApiError, apiPost } from './apiClient'

const DEMO_DELAY_MS = 600

/**
 * Demo sign-in, until the API exists: accepts the email and password in .env.local.
 * It only keeps people out of the screens; it is not security. A real build must set VITE_API_BASE_URL.
 */
async function demoLogin({ email, password }: LoginCredentials): Promise<AuthSession> {
  // Only on the dev server: a production build leaves out the demo email and password altogether.
  if (!import.meta.env.DEV) {
    throw new ApiError('Sign-in is not set up. Set VITE_API_BASE_URL to the admin API before building.')
  }
  await new Promise((resolve) => setTimeout(resolve, DEMO_DELAY_MS))
  const demoEmail = import.meta.env.VITE_DEMO_ADMIN_EMAIL
  const demoPassword = import.meta.env.VITE_DEMO_ADMIN_PASSWORD
  if (!demoEmail || !demoPassword) {
    throw new ApiError('Sign-in is not set up. Add the demo admin email and password to .env.local.')
  }
  if (email.trim().toLowerCase() !== demoEmail.toLowerCase() || password !== demoPassword) {
    throw new ApiError('Incorrect email or password.', 401)
  }
  return {
    token: `demo-${crypto.randomUUID()}`,
    user: { id: 'demo-admin', name: 'Admin', email: demoEmail, role: 'superadmin' },
    expiresAt: new Date(Date.now() + DEMO_SESSION_HOURS * 60 * 60 * 1000).toISOString(),
  }
}

/** What POST /auth/login answers in `data`. */
interface LoginData {
  access_token: string
  token_type: 'bearer'
  /** Seconds until the token expires. */
  expires_in: number
  user: { id: number; name: string; email: string; role: UserRole }
}

/**
 * Signs in through POST /auth/login and keeps the token for the session.
 * The API refuses a wrong password (401), an inactive account (403) and repeated failures (429) with its own message.
 * Super Admins and Admins may sign in; any other role is refused, as the API would refuse its requests.
 */
export async function login(credentials: LoginCredentials): Promise<AuthSession> {
  if (USE_MOCK_AUTH) return demoLogin(credentials)
  const data = await apiPost<LoginData>('/auth/login', {
    email: credentials.email.trim(),
    password: credentials.password,
  })
  const { user } = data
  if (!isUserRole(user.role)) {
    throw new ApiError('This account cannot use the admin panel. Only Super Admins and Admins can sign in.', 403)
  }
  return {
    token: data.access_token,
    user: { id: String(user.id), name: user.name, email: user.email, role: user.role },
    expiresAt: new Date(Date.now() + data.expires_in * 1000).toISOString(),
  }
}

/** The token is a JWT the API does not keep, so signing out is forgetting it here (see AuthProvider). */
export async function logout(): Promise<void> {}
