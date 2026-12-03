// Recherche insensible à la casse et aux accents.
const normalize = (text) =>
  String(text ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export const matchesSearch = (search, ...texts) => {
  const term = normalize(search.trim())
  return !term || texts.some((text) => normalize(text).includes(term))
}
