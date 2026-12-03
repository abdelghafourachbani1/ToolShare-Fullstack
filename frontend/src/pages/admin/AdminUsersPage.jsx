import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { QueryState } from '../../components/ui/QueryState'
import { CreateUserModal } from '../../components/users/CreateUserModal'
import { UserManager } from '../../components/users/UserManager'
import { useUsers } from '../../hooks/useUsers'

export function AdminUsersPage() {
  const usersQuery = useUsers()
  const [isCreating, setIsCreating] = useState(false)

  return (
    <>
      <PageHeader title="Utilisateurs" description="Les comptes clients, managers et administrateurs.">
        <Button onClick={() => setIsCreating(true)}>Créer un compte</Button>
      </PageHeader>
      <QueryState query={usersQuery}>{(users) => <UserManager users={users} />}</QueryState>
      {isCreating && <CreateUserModal onClose={() => setIsCreating(false)} />}
    </>
  )
}
