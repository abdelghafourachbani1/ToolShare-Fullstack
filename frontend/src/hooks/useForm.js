import { useState } from 'react'
import { validateForm } from '../utils/validators'

// Formulaire contrôlé relié à une mutation React Query.
// `toPayload` transforme les valeurs saisies en données attendues par l'API.
export function useForm({ initialValues, schema, mutation, toPayload = (values) => values, onSuccess }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const setValue = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: null }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm(schema, values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) mutation.mutate(toPayload(values), { onSuccess })
  }

  // Propriétés à étaler sur un FormField ou un Select.
  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (event) => setValue(name, event.target.value),
  })

  return { values, setValue, field, handleSubmit }
}
