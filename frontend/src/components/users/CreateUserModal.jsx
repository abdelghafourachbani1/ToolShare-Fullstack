import { useForm } from '../../hooks/useForm'
import { useCreateUser } from '../../hooks/useUsers'
import { createUserSchema } from '../../utils/formSchemas'
import { ROLES, toRolePayload } from '../../utils/roles'
import { Form } from '../ui/Form'
import { FormField } from '../ui/FormField'
import { Modal } from '../ui/Modal'
import { RoleFields } from './RoleFields'

export function CreateUserModal({ onClose }) {
  const mutation = useCreateUser()
  const form = useForm({
    initialValues: { nom: '', email: '', motDePasse: '', role: ROLES.MANAGER, magasin: '' },
    schema: createUserSchema,
    mutation,
    toPayload: ({ role, magasin, ...account }) => ({ ...account, ...toRolePayload({ role, magasin }) }),
    onSuccess: onClose,
  })
  const { field, handleSubmit } = form

  return (
    <Modal title="Créer un compte" onClose={onClose}>
      <Form onSubmit={handleSubmit} mutation={mutation} submitLabel="Créer le compte" onCancel={onClose}>
        <RoleFields form={form} />
        <FormField label="Nom complet" autoComplete="off" {...field('nom')} />
        <FormField label="Adresse e-mail" type="email" autoComplete="off" {...field('email')} />
        <FormField
          label="Mot de passe provisoire"
          type="password"
          autoComplete="new-password"
          hint="8 caractères minimum."
          {...field('motDePasse')}
        />
      </Form>
    </Modal>
  )
}
