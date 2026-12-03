import { ToolCatalogue } from '../../components/tools/ToolCatalogue'
import { PageHeader } from '../../components/ui/PageHeader'
import { QueryState } from '../../components/ui/QueryState'
import { useStores } from '../../hooks/useStores'
import { useTools } from '../../hooks/useTools'

export function ToolsPage() {
  const toolsQuery = useTools()
  const { data: stores = [] } = useStores()

  return (
    <>
      <PageHeader title="Matériel" description="Tout le matériel proposé par les magasins ToolShare." />
      <QueryState query={toolsQuery} emptyTitle="Aucun matériel n'est proposé pour le moment.">
        {(tools) => <ToolCatalogue tools={tools} stores={stores} />}
      </QueryState>
    </>
  )
}
