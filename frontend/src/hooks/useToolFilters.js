import { useMemo, useState } from 'react'
import { getCategories } from '../utils/tools'
import { matchesSearch } from '../utils/text'

const INITIAL_FILTERS = { search: '', category: '', availability: '', store: '' }

export function useToolFilters(tools) {
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const { search, category, availability, store } = filters

  const filteredTools = useMemo(
    () =>
      tools.filter(
        (tool) =>
          matchesSearch(search, tool.nom, tool.reference, tool.description) &&
          (!category || tool.categorie === category) &&
          (!availability || tool.disponible === (availability === 'available')) &&
          (!store || tool.magasin === store),
      ),
    [tools, search, category, availability, store],
  )
  const categories = useMemo(() => getCategories(tools), [tools])

  const filterField = (name) => ({
    name,
    value: filters[name],
    onChange: (event) => setFilters((current) => ({ ...current, [name]: event.target.value })),
  })

  return { filteredTools, filterField, categories }
}
