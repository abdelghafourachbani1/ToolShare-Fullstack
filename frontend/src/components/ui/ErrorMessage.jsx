import { Alert } from './Alert'
import { Button } from './Button'

export function ErrorMessage({ error, onRetry }) {
  const details = error.details ?? []

  return (
    <Alert tone="danger">
      <p>{error.message}</p>
      {details.length > 0 && (
        <ul>
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      )}
      {onRetry && (
        <Button variant="secondary" size="small" onClick={onRetry}>
          Réessayer
        </Button>
      )}
    </Alert>
  )
}
