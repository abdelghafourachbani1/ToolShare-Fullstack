import { useForm } from '../../hooks/useForm'
import { useReturnReservation } from '../../hooks/useReservations'
import { returnSchema } from '../../utils/formSchemas'
import { CONDITION_OPTIONS } from '../../utils/reservations'
import { Form } from '../ui/Form'
import { Modal } from '../ui/Modal'
import { Select } from '../ui/Select'

export function ReturnModal({ reservation, onClose }) {
  const mutation = useReturnReservation()
  const { field, handleSubmit } = useForm({
    initialValues: { etatConstate: '' },
    schema: returnSchema,
    mutation,
    toPayload: ({ etatConstate }) => ({ id: reservation._id, etatConstate }),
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
      </Form>
    </Modal>
  )
}
