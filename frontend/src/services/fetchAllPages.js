const MAX_LIMIT = 100

// L'API limite chaque page à 100 éléments : on récupère les suivantes en parallèle.
// `fetchPage(params)` doit renvoyer { items, pagination }.
export async function fetchAllPages(fetchPage, params = {}) {
  const first = await fetchPage({ ...params, page: 1, limit: MAX_LIMIT })
  const otherPages = Array.from({ length: Math.max(first.pagination.pages - 1, 0) }, (_, index) =>
    fetchPage({ ...params, page: index + 2, limit: MAX_LIMIT }),
  )
  const pages = [first, ...(await Promise.all(otherPages))]

  // Une création entre deux pages peut décaler la liste : on écarte les doublons.
  const byId = new Map(pages.flatMap((page) => page.items).map((item) => [item._id, item]))
  return [...byId.values()]
}
