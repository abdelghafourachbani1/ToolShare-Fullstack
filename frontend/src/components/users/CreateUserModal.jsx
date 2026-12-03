import { useForm } from '../../hooks/useForm'
import { useStores } from '../../hooks/useStores'
import { useCreateUser } from '../../hooks/useUsers'
import { createUserSchema } from '../../utils/formSchemas'
import { ROLE_LABELS, ROLES } from '../../utils/roles'
import { Form } from '../ui/Form'
import { FormField } from '../ui/FormField'
import { Modal } from '../ui/Modal'
import { Select } from '../ui/Select'

// L'API ne permet pas de créer un second administrateur.
const ROLE_OPTIONS = [ROLES.MANAGER, ROLES.CLIENT].map((role) => ({ value: role, label: ROLE_LABELS[role] }))

export function CreateUserModal({ onClose }) {
  const { data: stores = [] } = useStores()
  const mutation = useCreateUser()
  const { values, field, handleSubmit } = useForm({
    initialValues: { nom: '', email: '', motDePasse: '', role: ROLES.MANAGER, magasin: '' },
    schema: createUserSchema,
    mutation,
    toPayload: ({ magasin, ...account }) => (account.role === ROLES.MANAGER ? { ...account, magasin } : account),
    onSuccess: onClose,
  })

  return (
    <Modal title="Créer un compte" onClose={onClose}>
      <Form onSubmit={handleSubmit} mutation={mutation} submitLabel="Créer le compte" onCancel={onClose}>
        <Select label="Rôle" options={ROLE_OPTIONS} {...field('role')} />
        {values.role === ROLES.MANAGER && (
          <Select
            label="Magasin"
            placeholder="Choisir un magasin"
            options={stores.filter(({ actif }) => actif).map(({ _id, nom }) => ({ value: _id, label: nom }))}
            {...field('magasin')}
          />
        )}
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
