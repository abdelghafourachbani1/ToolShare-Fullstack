import { useForm } from '../../hooks/useForm'
import { useUpdateUser } from '../../hooks/useUsers'
import { editUserSchema } from '../../utils/formSchemas'
import { Form } from '../ui/Form'
import { FormField } from '../ui/FormField'
import { Modal } from '../ui/Modal'

// L'API interdit de changer le rôle d'un compte existant : seuls le nom et l'e-mail sont modifiables.
export function EditUserModal({ user, onClose }) {
  const mutation = useUpdateUser()
  const { field, handleSubmit } = useForm({
    initialValues: { nom: user.nom, email: user.email },
    schema: editUserSchema,
    mutation,
    toPayload: (values) => ({ id: user._id, ...values }),
    onSuccess: onClose,
  })

  return (
    <Modal title="Modifier le compte" onClose={onClose}>
      <Form onSubmit={handleSubmit} mutation={mutation} submitLabel="Enregistrer" onCancel={onClose}>
        <FormField label="Nom complet" autoComplete="off" {...field('nom')} />
        <FormField label="Adresse e-mail" type="email" autoComplete="off" {...field('email')} />
      </Form>
    </Modal>
  )
}
