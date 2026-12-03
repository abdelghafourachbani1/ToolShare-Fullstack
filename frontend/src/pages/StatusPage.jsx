import { ButtonLink } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'
import { useAuth } from '../hooks/useAuth'
import { ROLE_HOME } from '../utils/roles'

function StatusPage({ title, message }) {
  const { role } = useAuth()

  return (
    <main className="page page--narrow">
      <PageHeader title={title} />
      <EmptyState title={message}>
        <ButtonLink to={role ? ROLE_HOME[role] : '/'}>
          {role ? 'Retour à mon espace' : "Retour à l'accueil"}
        </ButtonLink>
      </EmptyState>
    </main>
  )
}

export const ForbiddenPage = () => (
  <StatusPage title="Accès refusé" message="Votre compte ne permet pas d'ouvrir cette page." />
)

export const NotFoundPage = () => (
  <StatusPage title="Page introuvable" message="Cette adresse ne correspond à aucune page." />
)
