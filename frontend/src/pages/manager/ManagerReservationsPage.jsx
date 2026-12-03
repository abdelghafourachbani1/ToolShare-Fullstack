import { ReservationList } from '../../components/reservations/ReservationList'
import { PageHeader } from '../../components/ui/PageHeader'
import { QueryState } from '../../components/ui/QueryState'
import { useReservations } from '../../hooks/useReservations'

export function ManagerReservationsPage() {
  const reservationsQuery = useReservations()

  return (
    <>
      <PageHeader
        title="Réservations"
        description="Les réservations de votre magasin. Elles sont confirmées automatiquement si le matériel est libre."
      />
      <QueryState query={reservationsQuery} emptyTitle="Votre magasin n'a pas encore de réservation.">
        {(reservations) => (
          <ReservationList reservations={reservations} basePath="/manager/reservations" showClient />
        )}
      </QueryState>
    </>
  )
}
