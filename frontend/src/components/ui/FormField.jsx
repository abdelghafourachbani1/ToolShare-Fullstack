import { useId } from 'react'

// Champ étiqueté : `as` choisit l'élément rendu (input, textarea ou select).
export function FormField({ label, error, hint, as: Control = 'input', className = '', ...props }) {
  const id = useId()
  const messageId = `${id}-message`
  const message = error || hint

  return (
    <div className={`field ${className}`}>
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <Control
        id={id}
        className="field__control"
        aria-invalid={Boolean(error)}
        aria-describedby={message ? messageId : undefined}
        {...props}
      />
      {message && (
        <p id={messageId} className={error ? 'field__error' : 'field__hint'}>
          {message}
        </p>
      )}
    </div>
  )
}
