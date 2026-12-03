import { useCallback, useEffect, useMemo, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { FORBIDDEN_EVENT, UNAUTHORIZED_EVENT } from '../services/apiClient'
import { authService } from '../services/auth.service'
import { clearToken, getToken, setToken } from '../services/tokenStorage'
import { AuthContext } from './AuthContext'

// `notice` explique sur la page de connexion pourquoi la session s'est terminée.
const ANONYMOUS = { token: null, user: null, restoreError: null, notice: null }

const EXPIRED_NOTICE = 'Votre session a expiré. Reconnectez-vous pour continuer.'
const DISABLED_NOTICE = 'Votre compte a été désactivé. Contactez votre administrateur.'

export function AuthProvider({ children }) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const [session, setSession] = useState(() => ({ ...ANONYMOUS, token: getToken() }))
  const { token, user, restoreError, notice } = session

  // Les données d'un compte ne doivent jamais rester en cache pour le suivant.
  const endSession = useCallback(
    (reason = null) => {
      clearToken()
      queryClient.removeQueries()
      setSession({ ...ANONYMOUS, notice: reason })
    },
    [queryClient],
  )

  const logout = useCallback(() => endSession(), [endSession])

  const login = useCallback(
    async (credentials) => {
      const { token: newToken, user: newUser } = await authService.login(credentials)
      setToken(newToken)
      queryClient.removeQueries()
      setSession({ ...ANONYMOUS, token: newToken, user: newUser })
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
        if (isCurrent) setSession({ ...ANONYMOUS, token, user: profile })
      })
      .catch((error) => {
        if (!isCurrent) return
        // Le 401 est déjà traité par UNAUTHORIZED_EVENT. Une panne réseau, elle, garde la session.
        if (error.status === 401) return
        if (error.status === 403) endSession(DISABLED_NOTICE)
        else setSession({ ...ANONYMOUS, token, restoreError: error })
      })

    return () => {
      isCurrent = false
    }
  }, [isRestoring, token, endSession])

  const retryRestore = useCallback(
    () => setSession((current) => ({ ...current, restoreError: null })),
    [],
  )

  useEffect(() => {
    const handleUnauthorized = () => endSession(EXPIRED_NOTICE)
    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized)
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized)
  }, [endSession])

  // Lecture interdite : on relit le profil pour distinguer un compte désactivé d'un accès refusé.
  // Cela met aussi à jour le magasin d'un manager qui vient d'être réaffecté.
  useEffect(() => {
    const handleForbidden = async () => {
      try {
        const profile = await authService.getProfile()
        if (getToken() !== token) return
        setSession({ ...ANONYMOUS, token, user: profile })
        navigate('/403', { replace: true })
      } catch (error) {
        if (error.status === 403 && getToken() === token) endSession(DISABLED_NOTICE)
      }
    }
    window.addEventListener(FORBIDDEN_EVENT, handleForbidden)
    return () => window.removeEventListener(FORBIDDEN_EVENT, handleForbidden)
  }, [token, navigate, endSession])

  const value = useMemo(
    () => ({
      user,
      role: user?.role ?? null,
      token,
      isAuthenticated: Boolean(user),
      isRestoring,
      restoreError,
      notice,
      retryRestore,
      login,
      logout,
    }),
    [user, token, isRestoring, restoreError, notice, retryRestore, login, logout],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
