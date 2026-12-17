import type { UserRole } from './user'

export interface AdminUser {
  id: string
  name: string
  email: string
  role: UserRole
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthSession {
  token: string
  user: AdminUser
  /** ISO time the session ends. */
  expiresAt: string
}
