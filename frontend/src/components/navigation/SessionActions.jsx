import { useAuth } from '../../hooks/useAuth'
import { Button } from '../ui/Button'

// Utilisateur connecté et bouton de déconnexion, affichés dans la barre de navigation.
export function SessionActions() {
  const { user, isAuthenticated, logout } = useAuth()
  if (!isAuthenticated) return null

  return (
    <>
      <span className="navbar__user">{user.nom}</span>
      <Button variant="secondary" size="small" onClick={logout}>
        Déconnexion
      </Button>
    </>
  )
}
