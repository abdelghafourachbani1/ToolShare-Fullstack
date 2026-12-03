import { useMemo, useState } from 'react'
import { endOfDay, startOfDay } from '../utils/dates'
import { matchesSearch } from '../utils/text'

const INITIAL_FILTERS = { status: '', store: '', client: '', from: '', to: '', sort: 'desc' }

export function useReservationFilters(reservations) {
  const [filters, setFilters] = useState(INITIAL_FILTERS)

  const filteredReservations = useMemo(() => {
    const { status, store, client, from, to, sort } = filters
    const direction = sort === 'asc' ? 1 : -1

    return (
      reservations
        .filter(
          ({ statut, magasin, utilisateur, dateDebut, dateFin }) =>
            (!status || statut === status) &&
            (!store || magasin?._id === store) &&
            matchesSearch(client, utilisateur?.nom, utilisateur?.email) &&
            // Une réservation est retenue dès qu'elle recoupe la période choisie.
            (!from || new Date(dateFin) >= startOfDay(from)) &&
            (!to || new Date(dateDebut) <= endOfDay(to)),
        )
        .sort((a, b) => direction * (new Date(a.dateDebut) - new Date(b.dateDebut)))
    )
  }, [reservations, filters])

  const filterField = (name) => ({
    name,
    value: filters[name],
    onChange: (event) => setFilters((current) => ({ ...current, [name]: event.target.value })),
  })

  return { filteredReservations, filterField }
}
