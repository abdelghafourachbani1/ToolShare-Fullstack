import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { ErrorMessage } from '../components/ui/ErrorMessage'
import { Loader } from '../components/ui/Loader'
import { useAuth } from '../hooks/useAuth'

// Réservé aux utilisateurs connectés.
export function PrivateRoute() {
  const { isAuthenticated, isRestoring, restoreError, retryRestore } = useAuth()
  const { pathname } = useLocation()

  if (isRestoring) return <Loader label="Ouverture de votre session…" />
  if (restoreError) {
    return (
      <main className="page page--narrow">
        <ErrorMessage error={restoreError} onRetry={retryRestore} />
      </main>
    )
  }
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: pathname }} replace />
  return <Outlet />
}
