import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

// Réservé à un rôle. À imbriquer dans PrivateRoute.
export function RoleRoute({ role: allowedRole }) {
  const { role } = useAuth()
  return role === allowedRole ? <Outlet /> : <Navigate to="/403" replace />
}
