import { Badge } from './Badge'

export function ActiveBadge({ isActive }) {
  return isActive ? <Badge tone="success">Actif</Badge> : <Badge>Désactivé</Badge>
}
