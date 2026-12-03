import { EmptyState } from './EmptyState'
import { ErrorMessage } from './ErrorMessage'
import { Loader } from './Loader'

// États communs à toutes les requêtes : chargement, erreur, liste vide, puis contenu.
// `query` accepte un résultat React Query ou tout objet { data, isPending, error, refetch }.
export function QueryState({ query, emptyTitle, children }) {
  const { data, isPending, error, refetch } = query

  if (data === undefined && error) return <ErrorMessage error={error} onRetry={refetch} />
  if (isPending) return <Loader />
  if (emptyTitle && data.length === 0) return <EmptyState title={emptyTitle} />
  return children(data)
}
