import { SpaceLayout } from './SpaceLayout'

const LINKS = [
  { to: '/manager', label: 'Tableau de bord', end: true },
  { to: '/manager/reservations', label: 'Réservations' },
  { to: '/manager/tools', label: 'Matériel' },
]

export function ManagerLayout() {
  return <SpaceLayout title="Espace manager" homePath="/manager" links={LINKS} />
}
