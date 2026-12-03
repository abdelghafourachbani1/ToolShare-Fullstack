import { Link, useParams } from 'react-router-dom'
import { ReservationForm } from '../../components/reservations/ReservationForm'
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
                  ["Nombre d'exemplaires", tool.quantite],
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
            <Card title="Réserver ce matériel">
              {tool.disponible ? (
                <ReservationForm key={tool._id} tool={tool} />
              ) : (
                <p>Ce matériel est indisponible pour le moment. Il ne peut pas être réservé.</p>
              )}
            </Card>
          </>
        )}
      </QueryState>
    </>
  )
}
