import { useStores } from '../../hooks/useStores'
import { ROLE_LABELS, ROLES } from '../../utils/roles'
import { Select } from '../ui/Select'

// L'API ne permet pas d'attribuer le rôle administrateur.
const ROLE_OPTIONS = [ROLES.MANAGER, ROLES.CLIENT].map((role) => ({ value: role, label: ROLE_LABELS[role] }))

// Rôle, et magasin si le rôle est manager. `form` : résultat de useForm.
export function RoleFields({ form: { values, field } }) {
  const { data: stores = [] } = useStores()

  return (
    <>
      <Select label="Rôle" options={ROLE_OPTIONS} {...field('role')} />
      {values.role === ROLES.MANAGER && (
        <Select
          label="Magasin"
          placeholder="Choisir un magasin"
          options={stores.filter(({ actif }) => actif).map(({ _id, nom }) => ({ value: _id, label: nom }))}
          {...field('magasin')}
        />
      )}
    </>
  )
}
