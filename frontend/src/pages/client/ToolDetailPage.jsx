import { Link, useParams } from 'react-router-dom'
import { ToolAvailabilityBadge } from '../../components/tools/ToolAvailabilityBadge'
import { Card } from '../../components/ui/Card'
import { DefinitionList } from '../../components/ui/DefinitionList'
import { PageHeader } from '../../components/ui/PageHeader'
import { QueryState } from '../../components/ui/QueryState'
import { useStoreNames } from '../../hooks/useStores'
import { useTool } from '../../hooks/useTools'

export function ToolDetailPage() {
  const { id } = useParams()
  const toolQuery = useTool(id)
  const storeNames = useStoreNames()

  return (
    <>
      <Link to="/tools">Tout le matériel</Link>
      <QueryState query={toolQuery}>
        {(tool) => (
          <>
            <PageHeader title={tool.nom}>
              <ToolAvailabilityBadge tool={tool} />
            </PageHeader>
            <Card title="Fiche matériel">
              <DefinitionList
                items={[
                  ['Référence', tool.reference],
                  ['Catégorie', tool.categorie],
                  [
                    'Magasin',
                    storeNames[tool.magasin] && (
                      <Link to={`/stores/${tool.magasin}`}>{storeNames[tool.magasin]}</Link>
                    ),
                  ],
                ]}
              />
              {tool.description && <p>{tool.description}</p>}
            </Card>
          </>
        )}
      </QueryState>
    </>
  )
}
