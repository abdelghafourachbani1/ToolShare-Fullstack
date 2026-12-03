import { ApiStatus } from '../components/ApiStatus'
import { Card } from '../components/ui/Card'

const STEPS = [
  { title: 'Trouvez votre matériel', text: 'Parcourez les magasins et le matériel disponible dans chacun.' },
  { title: 'Réservez votre créneau', text: 'Choisissez vos dates : la disponibilité est vérifiée aussitôt.' },
  { title: 'Retirez et rapportez', text: 'Le magasin enregistre la remise puis le retour du matériel.' },
]

export function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <h1>Le bon matériel, au bon moment</h1>
        <p>Réservez du matériel professionnel dans les magasins ToolShare et suivez vos locations en ligne.</p>
      </section>
      <div className="grid">
        {STEPS.map(({ title, text }) => (
          <Card key={title} title={title}>
            <p className="muted">{text}</p>
          </Card>
        ))}
      </div>
      <div>
        <ApiStatus />
      </div>
    </main>
  )
}
