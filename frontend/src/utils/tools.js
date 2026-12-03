// Catégories présentes dans une liste de matériel, triées et sans doublon.
export const getCategories = (tools) =>
  [...new Set(tools.map(({ categorie }) => categorie).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'))
