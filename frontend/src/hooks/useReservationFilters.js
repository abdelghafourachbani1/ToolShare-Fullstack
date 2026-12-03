import { useMemo, useState } from 'react'

const INITIAL_FILTERS = { status: '', sort: 'desc' }

export function useReservationFilters(reservations) {
  const [filters, setFilters] = useState(INITIAL_FILTERS)

  const filteredReservations = useMemo(() => {
    const { status, sort } = filters
    const direction = sort === 'asc' ? 1 : -1

    return reservations
      .filter((reservation) => !status || reservation.statut === status)
      .sort((a, b) => direction * (new Date(a.dateDebut) - new Date(b.dateDebut)))
  }, [reservations, filters])

  const filterField = (name) => ({
    name,
    value: filters[name],
    onChange: (event) => setFilters((current) => ({ ...current, [name]: event.target.value })),
  })

  return { filteredReservations, filterField }
}
