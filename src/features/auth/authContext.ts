import { createContext } from 'react'
import type { AdminUser, LoginCredentials } from '@/interfaces/auth'

export interface AuthContextValue {
  /** The signed-in admin, or null. */
  user: AdminUser | null
  /** Why the admin was signed out without asking, e.g. the session expired; shown on the login screen. */
  notice: string | null
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
