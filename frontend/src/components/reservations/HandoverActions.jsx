import { useState } from 'react'
import { useHandOverReservation } from '../../hooks/useReservations'
import { canHandOver, canReturn } from '../../utils/reservations'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { ConfirmModal } from '../ui/ConfirmModal'
import { ReturnModal } from './ReturnModal'

const ACTIONS = { HAND_OVER: 'handOver', RETURN: 'return' }

// Cycle : confirmée → remise → retournée. Seule l'étape suivante est active.
export function HandoverActions({ reservation }) {
  const [openAction, setOpenAction] = useState(null)
  const handOverMutation = useHandOverReservation()

  const handleClose = () => setOpenAction(null)
  const handleAskHandOver = () => {
    handOverMutation.reset()
    setOpenAction(ACTIONS.HAND_OVER)
  }

  return (
    <Card title="Remise et retour">
      <div className="actions">
        <Button disabled={!canHandOver(reservation)} onClick={handleAskHandOver}>
          Enregistrer la remise
        </Button>
        <Button disabled={!canReturn(reservation)} onClick={() => setOpenAction(ACTIONS.RETURN)}>
          Enregistrer le retour
        </Button>
      </div>
      {openAction === ACTIONS.HAND_OVER && (
        <ConfirmModal
          title="Enregistrer la remise ?"
          confirmLabel="Enregistrer la remise"
          variant="primary"
          mutation={handOverMutation}
          variables={reservation._id}
          onClose={handleClose}
        >
          <p>
            « {reservation.materiel?.nom} » est remis à {reservation.utilisateur?.nom}. La date et l'heure
            actuelles seront enregistrées.
          </p>
        </ConfirmModal>
      )}
      {openAction === ACTIONS.RETURN && <ReturnModal reservation={reservation} onClose={handleClose} />}
    </Card>
  )
}
