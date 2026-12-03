import { useMemo } from 'react'
import { countBy, STATUS_OPTIONS } from '../../utils/reservations'
import { Card } from '../ui/Card'
import { DefinitionList } from '../ui/DefinitionList'
import { StatGrid } from '../ui/StatGrid'

export function ReservationStats({ reservations }) {
  const { byStatus, byStore } = useMemo(
    () => ({
      byStatus: countBy(reservations, ({ statut }) => statut),
      byStore: countBy(reservations, ({ magasin }) => magasin?.nom ?? 'Magasin supprimé'),
    }),
    [reservations],
  )

  return (
    <>
      <StatGrid stats={STATUS_OPTIONS.map(({ value, label }) => ({ label, value: byStatus[value] ?? 0 }))} />
      <Card title="Réservations par magasin">
        <DefinitionList items={Object.entries(byStore).sort(([, a], [, b]) => b - a)} />
      </Card>
    </>
  )
}
