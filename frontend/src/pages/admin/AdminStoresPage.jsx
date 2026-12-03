import { useState } from 'react'
import { StoreFormModal } from '../../components/stores/StoreFormModal'
import { StoreManager } from '../../components/stores/StoreManager'
import { Button } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { QueryState } from '../../components/ui/QueryState'
import { useStores } from '../../hooks/useStores'

const NEW_STORE = {}

export function AdminStoresPage() {
  const storesQuery = useStores()
  const [editedStore, setEditedStore] = useState(null)

  return (
    <>
      <PageHeader title="Magasins">
        <Button onClick={() => setEditedStore(NEW_STORE)}>Créer un magasin</Button>
      </PageHeader>
      <QueryState query={storesQuery} emptyTitle="Aucun magasin. Créez le premier pour commencer.">
        {(stores) => <StoreManager stores={stores} onEdit={setEditedStore} />}
      </QueryState>
      {editedStore && (
        <StoreFormModal
          store={editedStore === NEW_STORE ? undefined : editedStore}
          onClose={() => setEditedStore(null)}
        />
      )}
    </>
  )
}
