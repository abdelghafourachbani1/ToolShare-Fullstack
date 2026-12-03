import { useState } from 'react'
import { useConfirmReservation, useRefuseReservation } from '../../hooks/useReservations'
import { isPendingRequest } from '../../utils/reservations'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { ConfirmModal } from '../ui/ConfirmModal'
import { ErrorMessage } from '../ui/ErrorMessage'

// Réponse du manager à une demande en attente.
export function PendingActions({ reservation }) {
  const [isRefusing, setIsRefusing] = useState(false)
  const confirmMutation = useConfirmReservation()
  const refuseMutation = useRefuseReservation()

  if (!isPendingRequest(reservation)) return null

  const handleAskRefuse = () => {
    refuseMutation.reset()
    setIsRefusing(true)
  }

  return (
    <Card title="Demande à traiter">
      {confirmMutation.isError && <ErrorMessage error={confirmMutation.error} />}
      <div className="actions">
        <Button isLoading={confirmMutation.isPending} onClick={() => confirmMutation.mutate(reservation._id)}>
          Confirmer la réservation
        </Button>
        <Button variant="danger" disabled={confirmMutation.isPending} onClick={handleAskRefuse}>
          Refuser
        </Button>
      </div>
      {isRefusing && (
        <ConfirmModal
          title="Refuser cette réservation ?"
          confirmLabel="Refuser la réservation"
          mutation={refuseMutation}
          variables={reservation._id}
          onClose={() => setIsRefusing(false)}
        >
          <p>Le créneau sera libéré. Ce choix est définitif.</p>
        </ConfirmModal>
      )}
    </Card>
  )
}
