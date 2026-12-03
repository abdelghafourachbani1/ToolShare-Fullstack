import { FormField } from '../ui/FormField'
import { Select } from '../ui/Select'

const AVAILABILITY_OPTIONS = [
  { value: 'available', label: 'Disponible' },
  { value: 'unavailable', label: 'Indisponible' },
]

// `stores` n'est fourni que si la liste couvre plusieurs magasins.
export function ToolFilters({ filterField, categories, stores }) {
  return (
    <div className="filters">
      <FormField label="Rechercher" type="search" placeholder="Nom ou référence" {...filterField('search')} />
      <Select
        label="Catégorie"
        placeholder="Toutes"
        options={categories.map((category) => ({ value: category, label: category }))}
        {...filterField('category')}
      />
      <Select
        label="Disponibilité"
        placeholder="Toutes"
        options={AVAILABILITY_OPTIONS}
        {...filterField('availability')}
      />
      {stores && (
        <Select
          label="Magasin"
          placeholder="Tous les magasins"
          options={stores.map(({ _id, nom }) => ({ value: _id, label: nom }))}
          {...filterField('store')}
        />
      )}
    </div>
  )
}
