import { useState } from 'react'
import { usePagination } from '../../hooks/usePagination'
import { useToolFilters } from '../../hooks/useToolFilters'
import { useRemoveTool, useSetToolAvailable } from '../../hooks/useTools'
import { Button } from '../ui/Button'
import { ConfirmModal } from '../ui/ConfirmModal'
import { EmptyState } from '../ui/EmptyState'
import { ErrorMessage } from '../ui/ErrorMessage'
import { Pagination } from '../ui/Pagination'
import { Table } from '../ui/Table'
import { ToolAvailabilityBadge } from './ToolAvailabilityBadge'
import { ToolFilters } from './ToolFilters'

export function ToolManager({ tools, onEdit }) {
  const [toolToRemove, setToolToRemove] = useState(null)
  const { filteredTools, filterField, categories } = useToolFilters(tools)
  const { pageItems, pagination } = usePagination(filteredTools)
  const availabilityMutation = useSetToolAvailable()
  const removeMutation = useRemoveTool()

  const handleAskRemove = (tool) => {
    removeMutation.reset()
    setToolToRemove(tool)
  }

  const columns = [
    { key: 'reference', header: 'Référence' },
    { key: 'nom', header: 'Nom' },
    { key: 'categorie', header: 'Catégorie', render: ({ categorie }) => categorie || '–' },
    { key: 'quantite', header: 'Quantité' },
    { key: 'etat', header: 'Disponibilité', render: (tool) => <ToolAvailabilityBadge tool={tool} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (tool) => (
        <div className="actions">
          <Button variant="secondary" size="small" onClick={() => onEdit(tool)}>
            Modifier
          </Button>
          <Button
            variant="secondary"
            size="small"
            isLoading={availabilityMutation.isPending && availabilityMutation.variables.id === tool._id}
            onClick={() => availabilityMutation.mutate({ id: tool._id, available: !tool.disponible })}
          >
            {tool.disponible ? 'Rendre indisponible' : 'Remettre en service'}
          </Button>
          <Button variant="danger" size="small" onClick={() => handleAskRemove(tool)}>
            Supprimer
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="stack">
      <ToolFilters filterField={filterField} categories={categories} />
      {availabilityMutation.isError && <ErrorMessage error={availabilityMutation.error} />}
      {filteredTools.length === 0 ? (
        <EmptyState title="Aucun matériel ne correspond à ces filtres." />
      ) : (
        <Table caption="Matériel du magasin" columns={columns} rows={pageItems} />
      )}
      <Pagination {...pagination} />
      {toolToRemove && (
        <ConfirmModal
          title="Supprimer ce matériel ?"
          confirmLabel="Supprimer"
          mutation={removeMutation}
          variables={toolToRemove._id}
          onClose={() => setToolToRemove(null)}
        >
          <p>
            « {toolToRemove.nom} » sera retiré définitivement du catalogue. Ses réservations passées restent
            consultables.
          </p>
        </ConfirmModal>
      )}
    </div>
  )
}
