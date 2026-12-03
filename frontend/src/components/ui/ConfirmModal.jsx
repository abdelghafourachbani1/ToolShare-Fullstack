import { Button } from './Button'
import { ErrorMessage } from './ErrorMessage'
import { Modal } from './Modal'

// Confirmation d'une action sensible. La fenêtre reste ouverte si la mutation échoue.
export function ConfirmModal({
  title,
  confirmLabel,
  variant = 'danger',
  mutation,
  variables,
  onSuccess,
  onClose,
  children,
}) {
  const handleConfirm = () =>
    mutation.mutate(variables, {
      onSuccess: () => {
        onSuccess?.()
        onClose()
      },
    })

  return (
    <Modal title={title} onClose={onClose}>
      <div className="stack">
        <div>{children}</div>
        {mutation.isError && <ErrorMessage error={mutation.error} />}
        <div className="actions actions--end">
          <Button variant="secondary" onClick={onClose}>
            Retour
          </Button>
          <Button variant={variant} isLoading={mutation.isPending} onClick={handleConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
