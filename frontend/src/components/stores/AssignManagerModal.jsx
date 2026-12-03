import { useForm } from '../../hooks/useForm'
import { useStoreNames } from '../../hooks/useStores'
import { useAssignStore } from '../../hooks/useUsers'
import { assignManagerSchema } from '../../utils/formSchemas'
import { Form } from '../ui/Form'
import { Modal } from '../ui/Modal'
import { Select } from '../ui/Select'

// `managers` : managers actifs. Un manager ne gère qu'un magasin : l'affectation remplace la précédente.
export function AssignManagerModal({ store, managers, onClose }) {
  const storeNames = useStoreNames()
  const mutation = useAssignStore()
  const { field, handleSubmit } = useForm({
    initialValues: { manager: '' },
    schema: assignManagerSchema,
    mutation,
    toPayload: ({ manager }) => ({ id: manager, magasin: store._id }),
    onSuccess: onClose,
  })

  const options = managers
    .filter(({ magasin }) => magasin !== store._id)
    .map(({ _id, nom, magasin }) => ({
      value: _id,
      label: `${nom} (${storeNames[magasin] ?? 'sans magasin'})`,
    }))

  return (
    <Modal title={`Affecter un manager à ${store.nom}`} onClose={onClose}>
      <Form
        onSubmit={handleSubmit}
        mutation={mutation}
        submitLabel="Affecter"
        onCancel={onClose}
        disabled={options.length === 0}
      >
        <Select
          label="Manager"
          placeholder="Choisir un manager"
          options={options}
          hint={
            options.length === 0
              ? 'Aucun autre manager actif. Créez-en un depuis la page Utilisateurs.'
              : 'Le manager quittera son magasin actuel.'
          }
          {...field('manager')}
        />
      </Form>
    </Modal>
  )
}
