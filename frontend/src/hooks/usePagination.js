import { useState } from 'react'

const DEFAULT_PAGE_SIZE = 12

export function usePagination(items, pageSize = DEFAULT_PAGE_SIZE) {
  const [requestedPage, setPage] = useState(1)
  const pageCount = Math.max(Math.ceil(items.length / pageSize), 1)
  // Un filtre peut réduire la liste : la page affichée reste toujours valide.
  const page = Math.min(requestedPage, pageCount)

  return {
    pageItems: items.slice((page - 1) * pageSize, page * pageSize),
    pagination: { page, pageCount, onPageChange: setPage },
  }
}
