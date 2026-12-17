import { AUTH_STORAGE_KEY } from '@/constants/app'
import type { AuthSession } from '@/interfaces/auth'
import { isUserRole } from '@/interfaces/user'

function isSession(value: unknown): value is AuthSession {
  if (typeof value !== 'object' || value === null) return false
  const session = value as Partial<AuthSession>
  return (
    typeof session.token === 'string' &&
    typeof session.expiresAt === 'string' &&
    typeof session.user === 'object' &&
    // Sessions saved with an old role (editor, user) sign in again.
    isUserRole(session.user?.role)
  )
}

export const isExpired = (session: AuthSession) => Date.parse(session.expiresAt) <= Date.now()

/** The saved session, or null if there is none or it has ended. */
export function readSession(): AuthSession | null {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) ?? 'null')
    if (!isSession(stored) || isExpired(stored)) return null
    return stored
  } catch {
    return null
  }
}

export function saveSession(session: AuthSession) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session))
}

export function clearSession() {
  localStorage.removeItem(AUTH_STORAGE_KEY)
}
