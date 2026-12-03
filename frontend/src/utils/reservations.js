export const STATUS = {
  CONFIRMED: 'CONFIRMEE',
  HANDED_OVER: 'EN_COURS',
  RETURNED: 'TERMINEE',
  CANCELLED: 'ANNULEE',
}

// L'API confirme une réservation dès sa création : il n'existe pas de statut « en attente ».
export const STATUS_DISPLAY = {
  [STATUS.CONFIRMED]: { label: 'Confirmée', tone: 'info' },
  [STATUS.HANDED_OVER]: { label: 'Remise', tone: 'warning' },
  [STATUS.RETURNED]: { label: 'Retournée', tone: 'success' },
  [STATUS.CANCELLED]: { label: 'Annulée', tone: 'neutral' },
}

export const STATUS_OPTIONS = Object.entries(STATUS_DISPLAY).map(([value, { label }]) => ({ value, label }))

const CONDITION_LABELS = { BON: 'Bon état', ENDOMMAGE: 'Endommagé' }

export const CONDITION_OPTIONS = Object.entries(CONDITION_LABELS).map(([value, label]) => ({ value, label }))

export const getConditionLabel = (condition) => CONDITION_LABELS[condition]

// Règles de l'API, reprises pour n'afficher que les actions possibles.
export const canCancel = ({ statut, dateDebut }) =>
  statut === STATUS.CONFIRMED && new Date(dateDebut) > new Date()

export const isLate = ({ statut, dateFin }) =>
  statut === STATUS.HANDED_OVER && new Date(dateFin) < new Date()

export const canHandOver = ({ statut }) => statut === STATUS.CONFIRMED

export const canReturn = ({ statut }) => statut === STATUS.HANDED_OVER

// Nombre de réservations par valeur de `getKey`, sous la forme { clé: nombre }.
export const countBy = (reservations, getKey) =>
  reservations.reduce((counts, reservation) => {
    const key = getKey(reservation)
    return { ...counts, [key]: (counts[key] ?? 0) + 1 }
  }, {})
