import { useMutation } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Alert } from '../components/ui/Alert'
import { Card } from '../components/ui/Card'
import { Form } from '../components/ui/Form'
import { FormField } from '../components/ui/FormField'
import { PageHeader } from '../components/ui/PageHeader'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import { loginSchema } from '../utils/formSchemas'

export function LoginPage() {
  const { login, notice } = useAuth()
  // Une fois la session ouverte, GuestRoute redirige vers l'espace du rôle.
  const mutation = useMutation({ mutationFn: login })
  const { field, handleSubmit } = useForm({
    initialValues: { email: '', motDePasse: '' },
    schema: loginSchema,
    mutation,
  })

  return (
    <main className="page page--narrow">
      <PageHeader title="Connexion" />
      {notice && <Alert>{notice}</Alert>}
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
