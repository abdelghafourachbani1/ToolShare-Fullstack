const HOUR_MS = 60 * 60 * 1000
const DAY_MS = 24 * HOUR_MS

const dateTimeFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })

export const formatDateTime = (date) => (date ? dateTimeFormat.format(new Date(date)) : '')

// Valeur attendue par <input type="datetime-local">, dans le fuseau de l'utilisateur.
export const toDateTimeInput = (date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
  return local.toISOString().slice(0, 16)
}

export const hoursBetween = (start, end) => (new Date(end) - new Date(start)) / HOUR_MS

export const addDays = (date, days) => new Date(new Date(date).getTime() + days * DAY_MS)

// Bornes d'une journée saisie dans un <input type="date">, dans le fuseau de l'utilisateur.
export const startOfDay = (day) => new Date(`${day}T00:00`)

export const endOfDay = (day) => new Date(`${day}T23:59:59.999`)
