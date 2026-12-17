import type { RecordStatus } from './common'

/** Super Admins and Admins have the same rights: the whole admin panel, including Manage Users. */
export type UserRole = 'superadmin' | 'admin'

export const userRoleLabels: Record<UserRole, string> = {
  superadmin: 'Super Admin',
  admin: 'Admin',
}

export const userRoles = Object.keys(userRoleLabels) as UserRole[]

export const isUserRole = (value: unknown): value is UserRole => userRoles.includes(value as UserRole)

/** A person with an account. Inactive users cannot sign in. */
export interface User {
  id: string
  name: string
  email: string
  /** A 10-digit mobile number: the API's `mobile`. */
  phone: string
  role: UserRole
  status: RecordStatus
  /** ISO time the account was made. */
  createdAt: string
  updatedAt: string
}

/** What the Add and Edit forms send. The password is required when adding; when editing, empty keeps the current one. */
export type UserInput = Pick<User, 'name' | 'email' | 'phone' | 'role' | 'status'> & { password: string }
