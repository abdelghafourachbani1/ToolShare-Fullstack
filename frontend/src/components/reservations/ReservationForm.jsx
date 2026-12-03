import { useCreateReservation } from '../../hooks/useReservations'
import { useForm } from '../../hooks/useForm'
import { hoursBetween, toDateTimeInput } from '../../utils/dates'
import { getReservationSchema } from '../../utils/formSchemas'
import { Alert } from '../ui/Alert'
import { ButtonLink } from '../ui/Button'
import { Form } from '../ui/Form'
import { FormField } from '../ui/FormField'
import { FreeSlots } from './FreeSlots'

const CONFLICT = 409
const HOUR_MS = 60 * 60 * 1000

export function ReservationForm({ tool }) {
  const mutation = useCreateReservation()
  const { values, setValue, field, handleSubmit } = useForm({
    initialValues: { debut: '', fin: '', quantite: '1' },
    schema: getReservationSchema(tool.quantite),
    mutation,
    // L'API attend un début en UTC et une durée ; elle calcule elle-même la date de fin.
    toPayload: ({ debut, fin, quantite }) => ({
      magasin: tool.magasin,
      materiel: tool._id,
      dateDebut: new Date(debut).toISOString(),
      dureeHeures: hoursBetween(debut, fin),
      quantite: Number(quantite),
    }),
  })

  const handleSelectSlot = (slot) => {
    const start = new Date(slot)
    const end = new Date(start.getTime() + mutation.variables.dureeHeures * HOUR_MS)
    setValue('debut', toDateTimeInput(start))
    setValue('fin', toDateTimeInput(end))
    mutation.reset()
  }

  if (mutation.isSuccess) {
    return (
      <Alert tone="success">
        <p>Votre demande est enregistrée. Le magasin doit maintenant la confirmer.</p>
        <ButtonLink to="/reservations" size="small">
          Voir mes réservations
        </ButtonLink>
      </Alert>
    )
  }

  return (
    <div className="stack">
      <Form onSubmit={handleSubmit} mutation={mutation} submitLabel="Réserver">
        <div className="filters">
          <FormField label="Début" type="datetime-local" min={toDateTimeInput(new Date())} {...field('debut')} />
          <FormField label="Fin" type="datetime-local" min={values.debut} {...field('fin')} />
          <FormField
            label="Quantité"
            type="number"
            min="1"
            max={tool.quantite}
            {...field('quantite')}
          />
        </div>
      </Form>
      {mutation.error?.status === CONFLICT && tool.disponible && (
        <FreeSlots request={mutation.variables} onSelect={handleSelectSlot} />
      )}
    </div>
  )
}
