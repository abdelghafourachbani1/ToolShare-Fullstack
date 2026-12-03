export const STATUS = {
  PENDING: 'EN_ATTENTE',
  CONFIRMED: 'CONFIRMEE',
  HANDED_OVER: 'EN_COURS',
  RETURNED: 'TERMINEE',
  CANCELLED: 'ANNULEE',
  REFUSED: 'REFUSEE',
}

export const STATUS_DISPLAY = {
  [STATUS.PENDING]: { label: 'En attente', tone: 'warning' },
  [STATUS.CONFIRMED]: { label: 'Confirmée', tone: 'success' },
  [STATUS.HANDED_OVER]: { label: 'Remise', tone: 'info' },
  [STATUS.RETURNED]: { label: 'Retournée', tone: 'neutral' },
  [STATUS.CANCELLED]: { label: 'Annulée', tone: 'neutral' },
  [STATUS.REFUSED]: { label: 'Refusée', tone: 'danger' },
}

export const STATUS_OPTIONS = Object.entries(STATUS_DISPLAY).map(([value, { label }]) => ({ value, label }))

const CONDITION_LABELS = { BON: 'Bon état', ENDOMMAGE: 'Endommagé' }

export const CONDITION_OPTIONS = Object.entries(CONDITION_LABELS).map(([value, label]) => ({ value, label }))

export const getConditionLabel = (condition) => CONDITION_LABELS[condition]

// Règles de l'API, reprises pour n'afficher que les actions possibles.
export const isPendingRequest = ({ statut }) => statut === STATUS.PENDING

export const canCancel = ({ statut, dateDebut }) =>
  [STATUS.PENDING, STATUS.CONFIRMED].includes(statut) && new Date(dateDebut) > new Date()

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
