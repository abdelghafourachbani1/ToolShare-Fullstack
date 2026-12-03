import { useFreeSlots } from '../../hooks/useReservations'
import { formatDateTime } from '../../utils/dates'
import { Button } from '../ui/Button'
import { Loader } from '../ui/Loader'

export function FreeSlots({ request, onSelect }) {
  const { data: slots = [], isPending, isError } = useFreeSlots(request)

  if (isPending) return <Loader label="Recherche d'autres dates…" />
  if (isError || slots.length === 0) {
    return <p>Aucune autre date proche n'est libre pour cette durée et cette quantité. Réduisez l'une des deux.</p>
  }

  return (
    <div className="stack">
      <p>Le matériel est libre pour la même durée et la même quantité à partir du :</p>
      <div className="actions">
        {slots.map((slot) => (
          <Button key={slot} variant="secondary" size="small" onClick={() => onSelect(slot)}>
            {formatDateTime(slot)}
          </Button>
        ))}
      </div>
    </div>
  )
}
