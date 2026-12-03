import { Link } from 'react-router-dom'
import { formatDateTime } from '../../utils/dates'
import { Card } from '../ui/Card'

const MAX_ITEMS = 5

// Les premières réservations à traiter, avec un lien vers leur détail.
export function ReservationShortlist({ title, emptyText, reservations, dateField, basePath }) {
  return (
    <Card title={title}>
      {reservations.length === 0 && <p className="muted">{emptyText}</p>}
      {reservations.slice(0, MAX_ITEMS).map((reservation) => (
        <div key={reservation._id}>
          <Link to={`${basePath}/${reservation._id}`}>{reservation.materiel?.nom ?? 'Réservation'}</Link>
          <p className="muted">
            {reservation.utilisateur?.nom} · {formatDateTime(reservation[dateField])}
          </p>
        </div>
      ))}
    </Card>
  )
}
