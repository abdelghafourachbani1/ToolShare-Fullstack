import { Badge } from '../ui/Badge'

export function ToolAvailabilityBadge({ tool }) {
  if (!tool.actif) return <Badge>Retiré</Badge>
  return tool.disponible ? <Badge tone="success">Disponible</Badge> : <Badge tone="warning">Indisponible</Badge>
}
