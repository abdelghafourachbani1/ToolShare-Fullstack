import { useAuth } from '../../hooks/useAuth'
import { ROLE_HOME, ROLE_LABELS } from '../../utils/roles'
import { Button, ButtonLink } from '../ui/Button'

// Actions de session de la barre de navigation, selon que l'utilisateur est connecté ou non.
export function SessionActions({ showSpaceLink = false }) {
  const { user, role, isAuthenticated, isRestoring, logout } = useAuth()

  if (isRestoring) return null
  if (!isAuthenticated) {
    return (
      <>
        <ButtonLink to="/register" variant="secondary" size="small">
          Inscription
        </ButtonLink>
        <ButtonLink to="/login" size="small">
          Connexion
        </ButtonLink>
      </>
    )
  }

  return (
    <>
      <span className="navbar__user" title={ROLE_LABELS[role]}>
        {user.nom}
      </span>
      {showSpaceLink && (
        <ButtonLink to={ROLE_HOME[role]} size="small">
          Mon espace
        </ButtonLink>
      )}
      <Button variant="secondary" size="small" onClick={logout}>
        Déconnexion
      </Button>
    </>
  )
}
