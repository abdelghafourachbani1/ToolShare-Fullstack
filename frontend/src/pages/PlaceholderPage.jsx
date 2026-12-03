import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'

// Provisoire : remplacée au fil des tickets des espaces Client, Manager et Admin.
export function PlaceholderPage({ title }) {
  return (
    <>
      <PageHeader title={title} />
      <EmptyState title="Cette page arrive bientôt." />
    </>
  )
}
