import { useForm } from '../../hooks/useForm'
import { useCreateStore, useUpdateStore } from '../../hooks/useStores'
import { storeSchema } from '../../utils/formSchemas'
import { Form } from '../ui/Form'
import { FormField } from '../ui/FormField'
import { Modal } from '../ui/Modal'

// Création (sans `store`) ou modification.
export function StoreFormModal({ store, onClose }) {
  const createMutation = useCreateStore()
  const updateMutation = useUpdateStore()
  const mutation = store ? updateMutation : createMutation

  const { field, handleSubmit } = useForm({
    initialValues: { nom: store?.nom ?? '', localisation: store?.localisation ?? '' },
    schema: storeSchema,
    mutation,
    toPayload: (values) => (store ? { id: store._id, ...values } : values),
    onSuccess: onClose,
  })

  return (
    <Modal title={store ? 'Modifier le magasin' : 'Créer un magasin'} onClose={onClose}>
      <Form onSubmit={handleSubmit} mutation={mutation} submitLabel="Enregistrer" onCancel={onClose}>
        <FormField label="Nom" {...field('nom')} />
        <FormField label="Adresse (facultatif)" {...field('localisation')} />
      </Form>
    </Modal>
  )
}
