import { SpaceLayout } from './SpaceLayout'

const LINKS = [
  { to: '/admin', label: 'Réservations', end: true },
  { to: '/admin/stores', label: 'Magasins' },
  { to: '/admin/users', label: 'Utilisateurs' },
]

export function AdminLayout() {
  return <SpaceLayout title="Espace administrateur" homePath="/admin" links={LINKS} />
}
