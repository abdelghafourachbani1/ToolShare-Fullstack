import { useState } from 'react'
import { useCancelReservation } from '../../hooks/useReservations'
import { canCancel } from '../../utils/reservations'
import { Button } from '../ui/Button'
import { ConfirmModal } from '../ui/ConfirmModal'

export function CancelReservation({ reservation }) {
  const [isConfirming, setIsConfirming] = useState(false)
  const mutation = useCancelReservation()

  if (!canCancel(reservation) && !isConfirming) {
    return <p className="muted">Une réservation peut être annulée tant qu'elle est confirmée et n'a pas commencé.</p>
  }

  return (
    <div className="actions">
      <Button variant="danger" onClick={() => setIsConfirming(true)}>
        Annuler la réservation
      </Button>
      {isConfirming && (
        <ConfirmModal
          title="Annuler cette réservation ?"
          confirmLabel="Annuler la réservation"
          mutation={mutation}
          variables={reservation._id}
          onClose={() => setIsConfirming(false)}
        >
          <p>Le créneau redeviendra disponible pour les autres clients.</p>
        </ConfirmModal>
      )}
    </div>
  )
}
