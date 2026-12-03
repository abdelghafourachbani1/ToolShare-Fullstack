import { Link, useParams } from 'react-router-dom'
import { useReservation } from '../../hooks/useReservations'
import { formatDateTime } from '../../utils/dates'
import { getConditionLabel } from '../../utils/reservations'
import { Card } from '../ui/Card'
import { DefinitionList } from '../ui/DefinitionList'
import { PageHeader } from '../ui/PageHeader'
import { QueryState } from '../ui/QueryState'
import { ReservationStatus } from './ReservationStatus'

// Détail commun aux trois espaces. `renderActions(reservation)` ajoute les actions du rôle.
export function ReservationDetail({ backPath, renderActions }) {
  const { id } = useParams()
  const reservationQuery = useReservation(id)

  return (
    <>
      <Link to={backPath}>Toutes les réservations</Link>
      <QueryState query={reservationQuery}>
        {(reservation) => (
          <>
            <PageHeader title={reservation.materiel?.nom ?? 'Réservation'}>
              <ReservationStatus reservation={reservation} />
            </PageHeader>
            <Card title="Détail de la réservation">
              <DefinitionList
                items={[
                  ['Référence du matériel', reservation.materiel?.reference],
                  ['Quantité', reservation.quantite],
                  ['Magasin', reservation.magasin?.nom],
                  ['Client', reservation.utilisateur?.nom],
                  ['E-mail du client', reservation.utilisateur?.email],
                  ['Début', formatDateTime(reservation.dateDebut)],
                  ['Fin', formatDateTime(reservation.dateFin)],
                  ['Remis le', formatDateTime(reservation.dateSortieReelle)],
                  ['Retourné le', formatDateTime(reservation.dateRetourReelle)],
                  ['État au retour', getConditionLabel(reservation.etatConstate)],
                  ['Remarques au retour', reservation.remarques],
                ]}
              />
            </Card>
            {renderActions?.(reservation)}
          </>
        )}
      </QueryState>
    </>
  )
}
