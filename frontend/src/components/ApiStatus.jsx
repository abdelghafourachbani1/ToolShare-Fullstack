import { useApiHealth } from '../hooks/useApiHealth'

export function ApiStatus() {
  const { data, isPending, isError } = useApiHealth()

  if (isPending) return <p role="status">Connexion au service…</p>
  if (isError || data.database !== 'connected') return <p role="status">Service momentanément indisponible</p>
  return <p role="status">Service disponible</p>
}
