import { Link, useParams } from 'react-router-dom'
import { ToolCatalogue } from '../../components/tools/ToolCatalogue'
import { PageHeader } from '../../components/ui/PageHeader'
import { QueryState } from '../../components/ui/QueryState'
import { useStore } from '../../hooks/useStores'
import { useTools } from '../../hooks/useTools'

export function StoreDetailPage() {
  const { id } = useParams()
  const storeQuery = useStore(id)
  const toolsQuery = useTools({ magasin: id })

  return (
    <>
      <Link to="/stores">Tous les magasins</Link>
      <QueryState query={storeQuery}>
        {(store) => (
          <>
            <PageHeader title={store.nom} description={store.localisation} />
            <QueryState query={toolsQuery} emptyTitle="Ce magasin ne propose pas encore de matériel.">
              {(tools) => <ToolCatalogue tools={tools} />}
            </QueryState>
          </>
        )}
      </QueryState>
    </>
  )
}
