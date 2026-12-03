import { Card } from './Card'

// stats : [{ label, value }]
export function StatGrid({ stats }) {
  return (
    <div className="stat-grid">
      {stats.map(({ label, value }) => (
        <Card key={label}>
          <p className="muted">{label}</p>
          <p className="stat-grid__value">{value}</p>
        </Card>
      ))}
    </div>
  )
}
