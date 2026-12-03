import { isLate, STATUS_DISPLAY } from '../../utils/reservations'
import { Badge } from '../ui/Badge'

export function ReservationStatus({ reservation }) {
  if (isLate(reservation)) return <Badge tone="danger">En retard</Badge>
  const { label, tone } = STATUS_DISPLAY[reservation.statut]
  return <Badge tone={tone}>{label}</Badge>
}
