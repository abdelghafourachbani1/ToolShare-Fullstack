import { useForm } from '../../hooks/useForm'
import { useReturnReservation } from '../../hooks/useReservations'
import { returnSchema } from '../../utils/formSchemas'
import { CONDITION_OPTIONS } from '../../utils/reservations'
import { Form } from '../ui/Form'
import { FormField } from '../ui/FormField'
import { Modal } from '../ui/Modal'
import { Select } from '../ui/Select'

export function ReturnModal({ reservation, onClose }) {
  const mutation = useReturnReservation()
  const { field, handleSubmit } = useForm({
    initialValues: { etatConstate: '', remarques: '' },
    schema: returnSchema,
    mutation,
    toPayload: (values) => ({ id: reservation._id, ...values }),
    onSuccess: onClose,
  })

  return (
    <Modal title="Enregistrer le retour" onClose={onClose}>
      <Form onSubmit={handleSubmit} mutation={mutation} submitLabel="Enregistrer le retour" onCancel={onClose}>
        <Select
          label="État du matériel"
          placeholder="Choisir un état"
          options={CONDITION_OPTIONS}
          hint="Un matériel endommagé devient indisponible jusqu'à sa remise en service."
          {...field('etatConstate')}
        />
        <FormField label="Remarques (facultatif)" as="textarea" {...field('remarques')} />
      </Form>
    </Modal>
  )
}
