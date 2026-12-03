import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Form } from '../components/ui/Form'
import { FormField } from '../components/ui/FormField'
import { PageHeader } from '../components/ui/PageHeader'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import { ApiError } from '../services/ApiError'
import { authService } from '../services/auth.service'
import { registerSchema } from '../utils/formSchemas'
import { ROLE_HOME } from '../utils/roles'

const REGISTER_ERRORS = {
  404: "L'inscription en ligne n'est pas ouverte. Demandez à votre magasin de créer votre compte.",
  409: 'Cette adresse e-mail est déjà utilisée. Connectez-vous ou choisissez une autre adresse.',
}

export function RegisterPage() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const mutation = useMutation({
    mutationFn: async (payload) => {
      try {
        await authService.register(payload)
      } catch (error) {
        const message = REGISTER_ERRORS[error.status]
        throw message ? new ApiError(message, { status: error.status }) : error
      }
      return login({ email: payload.email, motDePasse: payload.motDePasse })
    },
    onSuccess: (user) => navigate(ROLE_HOME[user.role], { replace: true }),
  })

  const { field, handleSubmit } = useForm({
    initialValues: { nom: '', email: '', motDePasse: '', confirmation: '' },
    schema: registerSchema,
    mutation,
    toPayload: ({ nom, email, motDePasse }) => ({ nom: nom.trim(), email: email.trim(), motDePasse }),
  })

  return (
    <main className="page page--narrow">
      <PageHeader title="Créer un compte" />
      <Card>
        <Form onSubmit={handleSubmit} mutation={mutation} submitLabel="Créer mon compte">
          <FormField label="Nom complet" autoComplete="name" {...field('nom')} />
          <FormField label="Adresse e-mail" type="email" autoComplete="email" {...field('email')} />
          <FormField
            label="Mot de passe"
            type="password"
            autoComplete="new-password"
            hint="8 caractères minimum."
            {...field('motDePasse')}
          />
          <FormField
            label="Confirmer le mot de passe"
            type="password"
            autoComplete="new-password"
            {...field('confirmation')}
          />
        </Form>
      </Card>
      <p>
        Déjà inscrit ? <Link to="/login">Se connecter</Link>
      </p>
    </main>
  )
}
