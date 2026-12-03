import { useMemo } from 'react'
import { ReservationShortlist } from '../../components/reservations/ReservationShortlist'
import { PageHeader } from '../../components/ui/PageHeader'
import { QueryState } from '../../components/ui/QueryState'
import { StatGrid } from '../../components/ui/StatGrid'
import { useAuth } from '../../hooks/useAuth'
import { useReservations } from '../../hooks/useReservations'
import { useStoreNames } from '../../hooks/useStores'
import { isLate, isPendingRequest, STATUS } from '../../utils/reservations'

const BASE_PATH = '/manager/reservations'

const sortByDate = (reservations, field) =>
  reservations.toSorted((a, b) => new Date(a[field]) - new Date(b[field]))

function Dashboard({ reservations }) {
  const { pending, toHandOver, handedOver, late } = useMemo(
    () => ({
      pending: sortByDate(reservations.filter(isPendingRequest), 'dateDebut'),
      toHandOver: sortByDate(
        reservations.filter(({ statut }) => statut === STATUS.CONFIRMED),
        'dateDebut',
      ),
      handedOver: reservations.filter(({ statut }) => statut === STATUS.HANDED_OVER),
      late: sortByDate(reservations.filter(isLate), 'dateFin'),
    }),
    [reservations],
  )

  return (
    <>
      <StatGrid
        stats={[
          { label: 'En attente', value: pending.length },
          { label: 'À remettre', value: toHandOver.length },
          { label: 'En cours', value: handedOver.length },
          { label: 'En retard', value: late.length },
        ]}
      />
      <div className="grid">
        <ReservationShortlist
          title="Demandes à traiter"
          emptyText="Aucune demande en attente."
          reservations={pending}
          dateField="dateDebut"
          basePath={BASE_PATH}
        />
        <ReservationShortlist
          title="Prochaines remises"
          emptyText="Aucune remise à préparer."
          reservations={toHandOver}
          dateField="dateDebut"
          basePath={BASE_PATH}
        />
        <ReservationShortlist
          title="Retours en retard"
          emptyText="Aucun retour en retard."
          reservations={late}
          dateField="dateFin"
          basePath={BASE_PATH}
        />
      </div>
    </>
  )
}

export function ManagerDashboardPage() {
  const { user } = useAuth()
  const storeNames = useStoreNames()
  const reservationsQuery = useReservations()

  return (
    <>
      <PageHeader title="Tableau de bord" description={storeNames[user.magasin]} />
      <QueryState query={reservationsQuery}>
        {(reservations) => <Dashboard reservations={reservations} />}
      </QueryState>
    </>
  )
}
