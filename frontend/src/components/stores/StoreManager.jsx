import { useMemo, useState } from 'react'
import { usePagination } from '../../hooks/usePagination'
import { useSetStoreActive } from '../../hooks/useStores'
import { useTools } from '../../hooks/useTools'
import { useUsers } from '../../hooks/useUsers'
import { ROLES } from '../../utils/roles'
import { ActiveBadge } from '../ui/ActiveBadge'
import { Button } from '../ui/Button'
import { ConfirmModal } from '../ui/ConfirmModal'
import { Pagination } from '../ui/Pagination'
import { Table } from '../ui/Table'
import { AssignManagerModal } from './AssignManagerModal'

const ACTIVE_TOOLS = { actif: true }

// Un indicateur dont la requête a échoué ou n'est pas terminée affiche « – », jamais un faux zéro.
const UNKNOWN = '–'

export function StoreManager({ stores, onEdit }) {
  const { data: tools } = useTools(ACTIVE_TOOLS)
  const { data: users } = useUsers()
  const { pageItems, pagination } = usePagination(stores)
  const activeMutation = useSetStoreActive()
  const [storeToAssign, setStoreToAssign] = useState(null)
  const [storeToToggle, setStoreToToggle] = useState(null)

  const managers = useMemo(
    () => users?.filter(({ role, actif }) => role === ROLES.MANAGER && actif),
    [users],
  )
  const toolsByStore = useMemo(() => tools && Object.groupBy(tools, ({ magasin }) => magasin), [tools])

  const handleAskToggle = (store) => {
    activeMutation.reset()
    setStoreToToggle(store)
  }

  const getManagerNames = (store) =>
    managers
      .filter(({ magasin }) => magasin === store._id)
      .map(({ nom }) => nom)
      .join(', ') || 'Aucun'

  const columns = [
    { key: 'nom', header: 'Nom' },
    { key: 'localisation', header: 'Adresse', render: ({ localisation }) => localisation || UNKNOWN },
    {
      key: 'materiels',
      header: 'Matériels',
      render: ({ _id }) => (toolsByStore ? (toolsByStore[_id]?.length ?? 0) : UNKNOWN),
    },
    {
      key: 'manager',
      header: 'Manager',
      render: (store) => (managers ? getManagerNames(store) : UNKNOWN),
    },
    { key: 'etat', header: 'État', render: ({ actif }) => <ActiveBadge isActive={actif} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (store) => (
        <div className="actions">
          <Button variant="secondary" size="small" onClick={() => onEdit(store)}>
            Modifier
          </Button>
          <Button
            variant="secondary"
            size="small"
            disabled={!store.actif || !managers}
            onClick={() => setStoreToAssign(store)}
          >
            Affecter un manager
          </Button>
          <Button
            variant={store.actif ? 'danger' : 'secondary'}
            size="small"
            onClick={() => handleAskToggle(store)}
          >
            {store.actif ? 'Désactiver' : 'Réactiver'}
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="stack">
      <Table caption="Magasins" columns={columns} rows={pageItems} />
      <Pagination {...pagination} />
      {storeToAssign && (
        <AssignManagerModal store={storeToAssign} managers={managers} onClose={() => setStoreToAssign(null)} />
      )}
      {storeToToggle && (
        <ConfirmModal
          title={storeToToggle.actif ? 'Désactiver ce magasin ?' : 'Réactiver ce magasin ?'}
          confirmLabel={storeToToggle.actif ? 'Désactiver' : 'Réactiver'}
          variant={storeToToggle.actif ? 'danger' : 'primary'}
          mutation={activeMutation}
          variables={{ id: storeToToggle._id, active: !storeToToggle.actif }}
          onClose={() => setStoreToToggle(null)}
        >
          <p>
            {storeToToggle.actif
              ? `« ${storeToToggle.nom} » et son matériel ne seront plus visibles des clients. L'historique est conservé.`
              : `« ${storeToToggle.nom} » et son matériel seront de nouveau visibles des clients.`}
          </p>
        </ConfirmModal>
      )}
    </div>
  )
}
