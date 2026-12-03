import { ReservationList } from '../../components/reservations/ReservationList'
import { ReservationStats } from '../../components/reservations/ReservationStats'
import { PageHeader } from '../../components/ui/PageHeader'
import { QueryState } from '../../components/ui/QueryState'
import { useReservations } from '../../hooks/useReservations'
import { useStores } from '../../hooks/useStores'

export function AdminReservationsPage() {
  const reservationsQuery = useReservations()
  const { data: stores = [] } = useStores()

  return (
    <>
      <PageHeader title="Réservations" description="Toutes les réservations, tous magasins confondus." />
      <QueryState query={reservationsQuery} emptyTitle="Aucune réservation n'a encore été faite.">
        {(reservations) => (
          <>
            <ReservationStats reservations={reservations} />
            <ReservationList
              reservations={reservations}
              basePath="/admin/reservations"
              stores={stores}
              showClient
              showStore
            />
          </>
        )}
      </QueryState>
    </>
  )
}
