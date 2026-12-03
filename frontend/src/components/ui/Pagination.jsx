import { Button } from './Button'

export function Pagination({ page, pageCount, onPageChange }) {
  if (pageCount <= 1) return null

  return (
    <nav className="pagination" aria-label="Pagination">
      <Button variant="secondary" size="small" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        Précédent
      </Button>
      <span aria-live="polite">
        Page {page} sur {pageCount}
      </span>
      <Button
        variant="secondary"
        size="small"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        Suivant
      </Button>
    </nav>
  )
}
