import { useQuery } from '@tanstack/react-query'
import { ApiError } from '../services/ApiError'
import { reservationsService } from '../services/reservations.service'
import { addDays } from '../utils/dates'
import { queryKeys } from '../utils/queryKeys'
import { ROLES } from '../utils/roles'
import { useApiMutation } from './useApiMutation'
import { useAuth } from './useAuth'

// Une réservation modifie aussi la disponibilité affichée du matériel.
const RESERVATION_KEYS = [queryKeys.reservations, queryKeys.tools]

// Client : ses réservations. Manager : celles de son magasin. Administrateur : toutes.
export function useReservations() {
  const { role } = useAuth()
  return useQuery({
    queryKey: [...queryKeys.reservations, 'list'],
    queryFn: () => (role === ROLES.CLIENT ? reservationsService.getMine() : reservationsService.getAll()),
  })
}

// L'API n'expose pas de lecture unitaire : le détail vient de la liste accessible à l'utilisateur.
export function useReservation(id) {
  const { data: reservations, error, isFetching, isPending, refetch } = useReservations()
  const reservation = reservations?.find(({ _id }) => _id === id)
  const isMissing = reservations && !reservation && !isFetching

  return {
    data: reservation,
    isPending: isPending || (!reservation && isFetching),
    error: isMissing ? new ApiError('Réservation introuvable.', { status: 404 }) : error,
    refetch,
  }
}

export const useCreateReservation = () => useApiMutation(reservationsService.create, RESERVATION_KEYS)

export const useCancelReservation = () => useApiMutation(reservationsService.cancel, RESERVATION_KEYS)

export const useHandOverReservation = () => useApiMutation(reservationsService.handOver, RESERVATION_KEYS)

export const useReturnReservation = () => useApiMutation(reservationsService.returnTool, RESERVATION_KEYS)

export const useConfirmReservation = () => useApiMutation(reservationsService.confirm, RESERVATION_KEYS)

export const useRefuseReservation = () => useApiMutation(reservationsService.refuse, RESERVATION_KEYS)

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
