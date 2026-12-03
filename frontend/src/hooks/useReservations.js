import { useQuery } from '@tanstack/react-query'
import { reservationsService } from '../services/reservations.service'
import { addDays } from '../utils/dates'
import { queryKeys } from '../utils/queryKeys'
import { useApiMutation } from './useApiMutation'

// Une réservation modifie aussi la disponibilité affichée du matériel.
const RESERVATION_KEYS = [queryKeys.reservations, queryKeys.tools]

export const useCreateReservation = () => useApiMutation(reservationsService.create, RESERVATION_KEYS)

const DAYS_TO_TRY = 14
const MAX_SUGGESTIONS = 3

async function findFreeSlots({ magasin, materiel, dateDebut, dureeHeures, quantite }) {
  const candidates = Array.from({ length: DAYS_TO_TRY }, (_, index) =>
    addDays(dateDebut, index + 1).toISOString(),
  )
  const availability = await Promise.all(
    candidates.map((start) =>
      reservationsService.checkAvailability({ magasin, materiel, dateDebut: start, dureeHeures, quantite }),
    ),
  )
  return candidates.filter((_, index) => availability[index]).slice(0, MAX_SUGGESTIONS)
}

// Après un conflit : même durée et même heure, sur les prochains jours libres.
export const useFreeSlots = (request) =>
  useQuery({
    queryKey: [...queryKeys.reservations, 'free-slots', request],
    queryFn: () => findFreeSlots(request),
    staleTime: 0,
  })
