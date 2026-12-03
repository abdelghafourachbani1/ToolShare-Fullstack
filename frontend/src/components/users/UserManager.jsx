import { useMemo, useState } from 'react'
import { usePagination } from '../../hooks/usePagination'
import { useStoreNames } from '../../hooks/useStores'
import { useSetUserActive } from '../../hooks/useUsers'
import { ROLE_LABELS, ROLES } from '../../utils/roles'
import { matchesSearch } from '../../utils/text'
import { ActiveBadge } from '../ui/ActiveBadge'
import { Button } from '../ui/Button'
import { ConfirmModal } from '../ui/ConfirmModal'
import { EmptyState } from '../ui/EmptyState'
import { FormField } from '../ui/FormField'
import { Pagination } from '../ui/Pagination'
import { Select } from '../ui/Select'
import { Table } from '../ui/Table'
import { ChangeRoleModal } from './ChangeRoleModal'
import { EditUserModal } from './EditUserModal'

const ROLE_OPTIONS = Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label }))

export function UserManager({ users }) {
  const storeNames = useStoreNames()
  const activeMutation = useSetUserActive()
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('')
  const [userToEdit, setUserToEdit] = useState(null)
  const [userToChangeRole, setUserToChangeRole] = useState(null)
  const [userToToggle, setUserToToggle] = useState(null)

  const filteredUsers = useMemo(
    () => users.filter((user) => matchesSearch(search, user.nom, user.email) && (!role || user.role === role)),
    [users, search, role],
  )
  const { pageItems, pagination } = usePagination(filteredUsers)

  const handleAskToggle = (user) => {
    activeMutation.reset()
    setUserToToggle(user)
  }

  const columns = [
    { key: 'nom', header: 'Nom' },
    { key: 'email', header: 'E-mail' },
    { key: 'role', header: 'Rôle', render: (user) => ROLE_LABELS[user.role] },
    { key: 'magasin', header: 'Magasin', render: ({ magasin }) => storeNames[magasin] ?? '–' },
    { key: 'etat', header: 'État', render: ({ actif }) => <ActiveBadge isActive={actif} /> },
    {
      key: 'actions',
      header: 'Actions',
      // L'API refuse toute modification d'un compte administrateur.
      render: (user) =>
        user.role === ROLES.ADMIN ? (
          <span className="muted">Compte protégé</span>
        ) : (
          <div className="actions">
            <Button variant="secondary" size="small" onClick={() => setUserToEdit(user)}>
              Modifier
            </Button>
            <Button variant="secondary" size="small" onClick={() => setUserToChangeRole(user)}>
              Changer le rôle
            </Button>
            <Button
              variant={user.actif ? 'danger' : 'secondary'}
              size="small"
              onClick={() => handleAskToggle(user)}
            >
              {user.actif ? 'Désactiver' : 'Réactiver'}
            </Button>
          </div>
        ),
    },
  ]

  return (
    <div className="stack">
      <div className="filters">
        <FormField
          label="Rechercher"
          type="search"
          placeholder="Nom ou e-mail"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Select
          label="Rôle"
          placeholder="Tous les rôles"
          options={ROLE_OPTIONS}
          value={role}
          onChange={(event) => setRole(event.target.value)}
        />
      </div>
      {filteredUsers.length === 0 ? (
        <EmptyState title="Aucun compte ne correspond à ces filtres." />
      ) : (
        <Table caption="Utilisateurs" columns={columns} rows={pageItems} />
      )}
      <Pagination {...pagination} />
      {userToEdit && <EditUserModal user={userToEdit} onClose={() => setUserToEdit(null)} />}
      {userToChangeRole && (
        <ChangeRoleModal user={userToChangeRole} onClose={() => setUserToChangeRole(null)} />
      )}
      {userToToggle && (
        <ConfirmModal
          title={userToToggle.actif ? 'Désactiver ce compte ?' : 'Réactiver ce compte ?'}
          confirmLabel={userToToggle.actif ? 'Désactiver' : 'Réactiver'}
          variant={userToToggle.actif ? 'danger' : 'primary'}
          mutation={activeMutation}
          variables={{ id: userToToggle._id, active: !userToToggle.actif }}
          onClose={() => setUserToToggle(null)}
        >
          <p>
            {userToToggle.actif
              ? `${userToToggle.nom} ne pourra plus se connecter. Son historique est conservé.`
              : `${userToToggle.nom} pourra de nouveau se connecter.`}
          </p>
        </ConfirmModal>
      )}
    </div>
  )
}
