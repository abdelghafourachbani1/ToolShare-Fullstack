import { usePagination } from '../../hooks/usePagination'
import { useReservationFilters } from '../../hooks/useReservationFilters'
import { formatDateTime } from '../../utils/dates'
import { ButtonLink } from '../ui/Button'
import { EmptyState } from '../ui/EmptyState'
import { Pagination } from '../ui/Pagination'
import { Table } from '../ui/Table'
import { ReservationFilters } from './ReservationFilters'
import { ReservationStatus } from './ReservationStatus'

const buildColumns = (basePath) => [
  { key: 'materiel', header: 'Matériel', render: ({ materiel }) => materiel?.nom ?? 'Matériel supprimé' },
  { key: 'magasin', header: 'Magasin', render: ({ magasin }) => magasin?.nom },
  { key: 'debut', header: 'Début', render: ({ dateDebut }) => formatDateTime(dateDebut) },
  { key: 'fin', header: 'Fin', render: ({ dateFin }) => formatDateTime(dateFin) },
  { key: 'statut', header: 'Statut', render: (reservation) => <ReservationStatus reservation={reservation} /> },
  {
    key: 'actions',
    header: 'Détail',
    render: ({ _id }) => (
      <ButtonLink to={`${basePath}/${_id}`} variant="secondary" size="small">
        Ouvrir
      </ButtonLink>
    ),
  },
]

// `basePath` : préfixe des pages de détail dans l'espace courant.
export function ReservationList({ reservations, basePath }) {
  const { filteredReservations, filterField } = useReservationFilters(reservations)
  const { pageItems, pagination } = usePagination(filteredReservations)

  return (
    <div className="stack">
      <ReservationFilters filterField={filterField} />
      {filteredReservations.length === 0 ? (
        <EmptyState title="Aucune réservation ne correspond à ces filtres." />
      ) : (
        <Table caption="Réservations" columns={buildColumns(basePath)} rows={pageItems} />
      )}
      <Pagination {...pagination} />
    </div>
  )
}
