import { ReservationList } from '../../components/reservations/ReservationList'
import { ButtonLink } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { QueryState } from '../../components/ui/QueryState'
import { useReservations } from '../../hooks/useReservations'

export function MyReservationsPage() {
  const reservationsQuery = useReservations()

  return (
    <>
      <PageHeader title="Mes réservations">
        <ButtonLink to="/tools">Nouvelle réservation</ButtonLink>
      </PageHeader>
      <QueryState query={reservationsQuery} emptyTitle="Vous n'avez pas encore de réservation.">
        {(reservations) => <ReservationList reservations={reservations} basePath="/reservations" showStore />}
      </QueryState>
    </>
  )
}
