import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { storesService } from '../services/stores.service'
import { queryKeys } from '../utils/queryKeys'

export const useStores = () => useQuery({ queryKey: queryKeys.stores, queryFn: storesService.getAll })

export const useStore = (id) =>
  useQuery({ queryKey: [...queryKeys.stores, id], queryFn: () => storesService.getById(id) })

// Table { identifiant: nom }, car l'API ne renvoie que l'identifiant du magasin d'un matériel.
export function useStoreNames() {
  const { data: stores } = useStores()
  return useMemo(() => Object.fromEntries((stores ?? []).map(({ _id, nom }) => [_id, nom])), [stores])
}
