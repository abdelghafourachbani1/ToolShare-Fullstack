import { useRef, useState } from 'react'
import { validateField, validateForm } from '../utils/validators'

// Les espaces d'un mot de passe sont significatifs : ces champs sont envoyés tels quels.
const UNTRIMMED_FIELDS = ['motDePasse', 'confirmation']

const trimValues = (values) =>
  Object.fromEntries(
    Object.entries(values).map(([name, value]) => [
      name,
      UNTRIMMED_FIELDS.includes(name) ? value : value.trim(),
    ]),
  )

// Formulaire contrôlé relié à une mutation React Query.
// `toPayload` transforme les valeurs saisies en données attendues par l'API.
export function useForm({ initialValues, schema, mutation, toPayload = (values) => values, onSuccess }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  // Verrou immédiat : le bouton n'est désactivé qu'au rendu suivant, trop tard pour un double envoi.
  const isSubmittingRef = useRef(false)

  const setError = (name, message) => setErrors((current) => ({ ...current, [name]: message }))

  const setValue = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
    setError(name, null)
  }

  // Un champ quitté sans être rempli n'est signalé qu'à l'envoi.
  const handleBlur = (name) => {
    const cleanValues = trimValues(values)
    if (cleanValues[name]) setError(name, validateField(schema[name] ?? [], cleanValues[name], cleanValues))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (isSubmittingRef.current) return

    const cleanValues = trimValues(values)
    const nextErrors = validateForm(schema, cleanValues)
    setErrors(nextErrors)

    const [firstInvalidField] = Object.keys(nextErrors)
    if (firstInvalidField) {
      event.currentTarget.elements[firstInvalidField]?.focus()
      return
    }

    isSubmittingRef.current = true
    mutation.mutate(toPayload(cleanValues), {
      onSuccess,
      onSettled: () => {
        isSubmittingRef.current = false
      },
    })
  }

  // Propriétés à étaler sur un FormField ou un Select.
  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (event) => setValue(name, event.target.value),
    onBlur: () => handleBlur(name),
  })

  return { values, setValue, field, handleSubmit }
}
