import { SpaceLayout } from './SpaceLayout'

const LINKS = [
  { to: '/stores', label: 'Magasins' },
  { to: '/tools', label: 'Matériel' },
  { to: '/reservations', label: 'Mes réservations' },
]

export function ClientLayout() {
  return <SpaceLayout title="Espace client" homePath="/stores" links={LINKS} />
}
