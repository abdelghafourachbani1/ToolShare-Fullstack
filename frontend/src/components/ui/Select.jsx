import { FormField } from './FormField'

// options : [{ value, label }]. `placeholder` ajoute un choix vide en tête de liste.
export function Select({ options, placeholder, ...props }) {
  return (
    <FormField as="select" {...props}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </FormField>
  )
}
