import axios from 'axios'
import { toApiError } from './ApiError'
import { getToken } from './tokenStorage'

// Événements émis par l'intercepteur ; la session et la navigation s'y abonnent.
export const UNAUTHORIZED_EVENT = 'auth:unauthorized'
export const FORBIDDEN_EVENT = 'auth:forbidden'

// Un 403 sur le profil signifie « compte désactivé » : la session le traite elle-même.
export const PROFILE_PATH = '/auth/me'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 15_000,
})

apiClient.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

function notifyAuthError({ config, response }) {
  const sentToken = config?.headers?.Authorization
  // Un 401 sans token (identifiants refusés) ou lié à une session déjà remplacée ne déconnecte pas.
  const isCurrentSession = sentToken && sentToken === `Bearer ${getToken()}`
  if (!isCurrentSession) return

  if (response?.status === 401) window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
  // Une lecture interdite mène à la page « accès refusé » ; une action interdite s'affiche sur place.
  if (response?.status === 403 && config.method === 'get' && config.url !== PROFILE_PATH) {
    window.dispatchEvent(new Event(FORBIDDEN_EVENT))
  }
}

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    notifyAuthError(error)
    return Promise.reject(toApiError(error))
  },
)
