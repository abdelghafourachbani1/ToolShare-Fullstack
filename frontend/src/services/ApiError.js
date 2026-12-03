const DEFAULT_MESSAGES = {
  401: 'Votre session a expiré. Reconnectez-vous.',
  403: "Vous n'avez pas accès à cette ressource.",
  404: 'Ressource introuvable.',
}

const FALLBACK_MESSAGE = 'Une erreur est survenue. Réessayez dans un instant.'

export class ApiError extends Error {
  constructor(message, { status = null, details = [] } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

// Ramène toutes les erreurs Axios à une seule forme : { message, status, details }.
export function toApiError(error) {
  if (error instanceof ApiError) return error
  if (!error.response) {
    return new ApiError('Serveur injoignable. Vérifiez votre connexion puis réessayez.')
  }

  const { status, data } = error.response
  // Les messages techniques d'une erreur 5xx ne sont jamais montrés à l'utilisateur.
  const apiMessage = status < 500 ? data?.message : null
  const details = status < 500 ? (data?.details ?? data?.errors ?? []) : []
  return new ApiError(apiMessage || DEFAULT_MESSAGES[status] || FALLBACK_MESSAGE, {
    status,
    details: Array.isArray(details) ? details : [],
  })
}
