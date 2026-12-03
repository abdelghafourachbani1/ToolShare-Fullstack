import { useMemo, useState } from 'react'
import { matchesSearch } from '../utils/text'

const INITIAL_FILTERS = { search: '', availability: '', store: '' }

export function useToolFilters(tools) {
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const { search, availability, store } = filters

  const filteredTools = useMemo(
    () =>
      tools.filter(
        (tool) =>
          matchesSearch(search, tool.nom, tool.reference, tool.description) &&
          (!availability || tool.disponible === (availability === 'available')) &&
          (!store || tool.magasin === store),
      ),
    [tools, search, availability, store],
  )

  const filterField = (name) => ({
    name,
    value: filters[name],
    onChange: (event) => setFilters((current) => ({ ...current, [name]: event.target.value })),
  })

  return { filteredTools, filterField }
}
