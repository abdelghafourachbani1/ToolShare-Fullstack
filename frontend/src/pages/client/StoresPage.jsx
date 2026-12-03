import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { QueryState } from '../../components/ui/QueryState'
import { useStores } from '../../hooks/useStores'

export function StoresPage() {
  const storesQuery = useStores()

  return (
    <>
      <PageHeader title="Magasins" description="Choisissez un magasin pour voir son matériel." />
      <QueryState query={storesQuery} emptyTitle="Aucun magasin n'est ouvert pour le moment.">
        {(stores) => (
          <div className="grid">
            {stores.map(({ _id, nom, localisation }) => (
              <Card key={_id} title={nom}>
                <p className="muted">{localisation || 'Adresse non renseignée'}</p>
                <ButtonLink to={`/stores/${_id}`} variant="secondary" size="small">
                  Voir le matériel
                </ButtonLink>
              </Card>
            ))}
          </div>
        )}
      </QueryState>
    </>
  )
}
