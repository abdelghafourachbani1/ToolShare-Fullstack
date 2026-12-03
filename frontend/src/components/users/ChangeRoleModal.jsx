import { useForm } from '../../hooks/useForm'
import { useSetUserRole } from '../../hooks/useUsers'
import { roleSchema } from '../../utils/formSchemas'
import { toRolePayload } from '../../utils/roles'
import { Form } from '../ui/Form'
import { Modal } from '../ui/Modal'
import { RoleFields } from './RoleFields'

export function ChangeRoleModal({ user, onClose }) {
  const mutation = useSetUserRole()
  const form = useForm({
    initialValues: { role: user.role, magasin: user.magasin ?? '' },
    schema: roleSchema,
    mutation,
    toPayload: (values) => ({ id: user._id, ...toRolePayload(values) }),
    onSuccess: onClose,
  })

  return (
    <Modal title={`Changer le rôle de ${user.nom}`} onClose={onClose}>
      <Form onSubmit={form.handleSubmit} mutation={mutation} submitLabel="Changer le rôle" onCancel={onClose}>
        <p>Ses droits changent immédiatement, même si cette personne est déjà connectée.</p>
        <RoleFields form={form} />
      </Form>
    </Modal>
  )
}
