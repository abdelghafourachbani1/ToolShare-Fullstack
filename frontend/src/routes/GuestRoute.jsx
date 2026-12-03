import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Loader } from '../components/ui/Loader'
import { useAuth } from '../hooks/useAuth'
import { getPostLoginPath } from '../utils/redirects'

// Connexion et inscription : un utilisateur connecté est envoyé vers son espace.
export function GuestRoute() {
  const { isAuthenticated, isRestoring, role } = useAuth()
  const { state } = useLocation()

  if (isRestoring) return <Loader label="Ouverture de votre session…" />
  if (isAuthenticated) return <Navigate to={getPostLoginPath(role, state?.from)} replace />
  return <Outlet />
}
