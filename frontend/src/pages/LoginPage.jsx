import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Form } from '../components/ui/Form'
import { FormField } from '../components/ui/FormField'
import { PageHeader } from '../components/ui/PageHeader'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import { loginSchema } from '../utils/formSchemas'
import { ROLE_HOME } from '../utils/roles'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (user) => navigate(ROLE_HOME[user.role], { replace: true }),
  })
  const { field, handleSubmit } = useForm({
    initialValues: { email: '', motDePasse: '' },
    schema: loginSchema,
    mutation,
  })

  return (
    <main className="page page--narrow">
      <PageHeader title="Connexion" />
      <Card>
        <Form onSubmit={handleSubmit} mutation={mutation} submitLabel="Se connecter">
          <FormField label="Adresse e-mail" type="email" autoComplete="email" {...field('email')} />
          <FormField
            label="Mot de passe"
            type="password"
            autoComplete="current-password"
            {...field('motDePasse')}
          />
        </Form>
      </Card>
      <p>
        Pas encore de compte ? <Link to="/register">Créer un compte</Link>
      </p>
    </main>
  )
}
