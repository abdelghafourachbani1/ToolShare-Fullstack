const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Une règle reçoit (valeur, toutes les valeurs) et renvoie un message d'erreur ou null.
export const required =
  (message = 'Ce champ est obligatoire.') =>
  (value) =>
    String(value ?? '').trim() ? null : message

export const requiredIf = (isRequired, message) => (value, values) =>
  isRequired(values) ? required(message)(value) : null

export const email = () => (value) =>
  EMAIL_PATTERN.test(value.trim()) ? null : 'Saisissez une adresse e-mail valide, par exemple nom@exemple.com.'

export const minLength = (min) => (value) =>
  value.length >= min ? null : `Saisissez au moins ${min} caractères.`

export const maxLength = (max) => (value) =>
  value.length <= max ? null : `Saisissez ${max} caractères au maximum.`

export const sameAs = (otherField, message) => (value, values) =>
  value === values[otherField] ? null : message

export const integerBetween =
  (min, max = Infinity) =>
  (value) => {
    const number = Number(value)
    if (Number.isInteger(number) && number >= min && number <= max) return null
    return max === Infinity
      ? `Saisissez un nombre entier à partir de ${min}.`
      : `Saisissez un nombre entier entre ${min} et ${max}.`
  }

export const notInPast = () => (value) =>
  new Date(value) >= new Date() ? null : 'Choisissez une date à venir.'

export const isAfter = (otherField, message) => (value, values) =>
  !values[otherField] || new Date(value) > new Date(values[otherField]) ? null : message

export const validateField = (rules, value, values) => {
  for (const rule of rules) {
    const message = rule(value, values)
    if (message) return message
  }
  return null
}

// schema : { champ: [règles] }. Renvoie uniquement les champs en erreur.
export const validateForm = (schema, values) =>
  Object.fromEntries(
    Object.entries(schema)
      .map(([name, rules]) => [name, validateField(rules, values[name], values)])
      .filter(([, message]) => message),
  )
