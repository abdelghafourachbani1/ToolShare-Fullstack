import { Button } from './Button'
import { ErrorMessage } from './ErrorMessage'

// Structure commune des formulaires : champs, erreur de l'API, boutons.
export function Form({ onSubmit, mutation, submitLabel, onCancel, disabled = false, children }) {
  return (
    <form className="stack" onSubmit={onSubmit} noValidate>
      {children}
      {mutation.isError && <ErrorMessage error={mutation.error} />}
      <div className="actions actions--end">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            Annuler
          </Button>
        )}
        <Button type="submit" isLoading={mutation.isPending} disabled={disabled}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
