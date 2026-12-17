import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { AuthSession, LoginCredentials } from '@/interfaces/auth'
import { setUnauthorizedHandler } from '@/services/apiClient'
import * as authService from '@/services/authService'
import { clearSession, readSession, saveSession } from '@/services/authStorage'
import { AuthContext } from './authContext'

/** setTimeout cannot wait longer than this (about 24.8 days). */
const MAX_TIMEOUT_MS = 2 ** 31 - 1

const SESSION_EXPIRED = 'Your session has expired. Please sign in again.'

/** Keeps the signed-in session: restores it on reload, ends it when it expires or the API refuses it. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(readSession)
  const [notice, setNotice] = useState<string | null>(null)

  const endSession = useCallback(() => {
    clearSession()
    setSession(null)
  }, [])

  /** Signed out without asking: the login screen says why. ProtectedRoute takes the admin there. */
  const expireSession = useCallback(() => {
    endSession()
    setNotice(SESSION_EXPIRED)
  }, [endSession])

  const login = useCallback(async (credentials: LoginCredentials) => {
    const next = await authService.login(credentials)
    saveSession(next)
    setNotice(null)
    setSession(next)
  }, [])

  const logout = useCallback(async () => {
    await authService.logout()
    endSession()
    setNotice(null)
  }, [endSession])

  // The API refusing the token (401) signs the admin out.
  useEffect(() => {
    setUnauthorizedHandler(expireSession)
    return () => setUnauthorizedHandler(null)
  }, [expireSession])

  // Signs out when the session expires, even with the page left open.
  useEffect(() => {
    if (!session) return
    const remaining = Math.min(Date.parse(session.expiresAt) - Date.now(), MAX_TIMEOUT_MS)
    const timer = window.setTimeout(expireSession, Math.max(remaining, 0))
    return () => window.clearTimeout(timer)
  }, [session, expireSession])

  // Signing in or out in another tab does the same here.
  useEffect(() => {
    const onStorage = () => setSession(readSession())
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const value = useMemo(() => ({ user: session?.user ?? null, notice, login, logout }), [session, notice, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
