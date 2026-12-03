import { useState } from 'react'
import { ToolFormModal } from '../../components/tools/ToolFormModal'
import { ToolManager } from '../../components/tools/ToolManager'
import { Button } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { QueryState } from '../../components/ui/QueryState'
import { useAuth } from '../../hooks/useAuth'
import { useTools } from '../../hooks/useTools'
import { getCategories } from '../../utils/tools'

const NEW_TOOL = {}

export function ManagerToolsPage() {
  const { user } = useAuth()
  // L'API n'autorise que le magasin du manager ; un matériel supprimé (inactif) n'est plus listé.
  const toolsQuery = useTools({ magasin: user.magasin, actif: true })
  const [editedTool, setEditedTool] = useState(null)

  return (
    <>
      <PageHeader title="Matériel" description="Le matériel de votre magasin.">
        <Button onClick={() => setEditedTool(NEW_TOOL)}>Ajouter un matériel</Button>
      </PageHeader>
      <QueryState query={toolsQuery} emptyTitle="Votre magasin n'a pas encore de matériel.">
        {(tools) => <ToolManager tools={tools} onEdit={setEditedTool} />}
      </QueryState>
      {editedTool && (
        <ToolFormModal
          tool={editedTool === NEW_TOOL ? undefined : editedTool}
          categories={getCategories(toolsQuery.data ?? [])}
          onClose={() => setEditedTool(null)}
        />
      )}
    </>
  )
}
