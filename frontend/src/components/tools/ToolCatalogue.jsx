import { usePagination } from '../../hooks/usePagination'
import { useStoreNames } from '../../hooks/useStores'
import { useToolFilters } from '../../hooks/useToolFilters'
import { ButtonLink } from '../ui/Button'
import { Card } from '../ui/Card'
import { EmptyState } from '../ui/EmptyState'
import { Pagination } from '../ui/Pagination'
import { ToolAvailabilityBadge } from './ToolAvailabilityBadge'
import { ToolFilters } from './ToolFilters'

export function ToolCatalogue({ tools, stores }) {
  const storeNames = useStoreNames()
  const { filteredTools, filterField, categories } = useToolFilters(tools)
  const { pageItems, pagination } = usePagination(filteredTools)

  return (
    <div className="stack">
      <ToolFilters filterField={filterField} categories={categories} stores={stores} />
      {filteredTools.length === 0 && <EmptyState title="Aucun matériel ne correspond à ces filtres." />}
      <div className="grid">
        {pageItems.map((tool) => (
          <Card key={tool._id} title={tool.nom} actions={<ToolAvailabilityBadge tool={tool} />}>
            <p className="muted">
              Réf. {tool.reference}
              {tool.categorie && ` · ${tool.categorie}`}
              {stores && ` · ${storeNames[tool.magasin] ?? ''}`}
            </p>
            <ButtonLink to={`/tools/${tool._id}`} variant="secondary" size="small">
              Voir la fiche
            </ButtonLink>
          </Card>
        ))}
      </div>
      <Pagination {...pagination} />
    </div>
  )
}
