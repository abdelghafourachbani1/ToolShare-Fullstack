import { useApiHealth } from '../hooks/useApiHealth'
import { Badge } from './ui/Badge'

export function ApiStatus() {
  const { data, isPending, isError } = useApiHealth()

  if (isPending) return <Badge>Connexion au service…</Badge>
  if (isError || data.database !== 'connected') return <Badge tone="danger">Service momentanément indisponible</Badge>
  return <Badge tone="success">Service disponible</Badge>
}
