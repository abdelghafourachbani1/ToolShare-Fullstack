import { STATUS_OPTIONS } from '../../utils/reservations'
import { Select } from '../ui/Select'

const SORT_OPTIONS = [
  { value: 'desc', label: 'Plus récentes' },
  { value: 'asc', label: 'Plus anciennes' },
]

export function ReservationFilters({ filterField }) {
  return (
    <div className="filters">
      <Select label="Statut" placeholder="Tous les statuts" options={STATUS_OPTIONS} {...filterField('status')} />
      <Select label="Trier par date" options={SORT_OPTIONS} {...filterField('sort')} />
    </div>
  )
}
