import { STATUS_OPTIONS } from '../../utils/reservations'
import { FormField } from '../ui/FormField'
import { Select } from '../ui/Select'

const SORT_OPTIONS = [
  { value: 'desc', label: 'Plus récentes' },
  { value: 'asc', label: 'Plus anciennes' },
]

// `showClient` : filtres de gestion (client et période), inutiles dans l'espace client.
// `stores` : propose le filtre par magasin (administrateur).
export function ReservationFilters({ filterField, showClient, stores }) {
  return (
    <div className="filters">
      <Select label="Statut" placeholder="Tous les statuts" options={STATUS_OPTIONS} {...filterField('status')} />
      {stores && (
        <Select
          label="Magasin"
          placeholder="Tous les magasins"
          options={stores.map(({ _id, nom }) => ({ value: _id, label: nom }))}
          {...filterField('store')}
        />
      )}
      {showClient && (
        <>
          <FormField label="Client" type="search" placeholder="Nom ou e-mail" {...filterField('client')} />
          <FormField label="Du" type="date" {...filterField('from')} />
          <FormField label="Au" type="date" {...filterField('to')} />
        </>
      )}
      <Select label="Trier par date" options={SORT_OPTIONS} {...filterField('sort')} />
    </div>
  )
}
