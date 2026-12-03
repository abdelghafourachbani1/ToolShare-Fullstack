import { useCallback, useEffect, useMemo, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { UNAUTHORIZED_EVENT } from '../services/apiClient'
import { authService } from '../services/auth.service'
import { clearToken, getToken, setToken } from '../services/tokenStorage'
import { AuthContext } from './AuthContext'

const ANONYMOUS = { token: null, user: null, restoreError: null }

export function AuthProvider({ children }) {
  const queryClient = useQueryClient()
  const [session, setSession] = useState(() => ({ ...ANONYMOUS, token: getToken() }))
  const { token, user, restoreError } = session

  // Les données d'un compte ne doivent jamais rester en cache pour le suivant.
  const logout = useCallback(() => {
    clearToken()
    queryClient.removeQueries()
    setSession(ANONYMOUS)
  }, [queryClient])

  const login = useCallback(
    async (credentials) => {
      const { token: newToken, user: newUser } = await authService.login(credentials)
      setToken(newToken)
      queryClient.removeQueries()
      setSession({ token: newToken, user: newUser, restoreError: null })
      return newUser
    },
    [queryClient],
  )

  // Au rechargement, seul le token est conservé : le profil et le rôle sont relus auprès de l'API.
  const isRestoring = Boolean(token) && !user && !restoreError
  useEffect(() => {
    if (!isRestoring) return undefined
    let isCurrent = true

    authService
      .getProfile()
      .then((profile) => {
        if (isCurrent) setSession({ token, user: profile, restoreError: null })
      })
      .catch((error) => {
        if (!isCurrent) return
        // 401 : session expirée ; 403 : compte désactivé. Une panne réseau, elle, garde la session.
        if (error.status === 401 || error.status === 403) logout()
        else setSession({ token, user: null, restoreError: error })
      })

    return () => {
      isCurrent = false
    }
  }, [isRestoring, token, logout])

  const retryRestore = useCallback(
    () => setSession((current) => ({ ...current, restoreError: null })),
    [],
  )

  useEffect(() => {
    window.addEventListener(UNAUTHORIZED_EVENT, logout)
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, logout)
  }, [logout])

  const value = useMemo(
    () => ({
      user,
      role: user?.role ?? null,
      token,
      isAuthenticated: Boolean(user),
      isRestoring,
      restoreError,
      retryRestore,
      login,
      logout,
    }),
    [user, token, isRestoring, restoreError, retryRestore, login, logout],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
