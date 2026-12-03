import { useQuery } from '@tanstack/react-query'
import { toolsService } from '../services/tools.service'
import { queryKeys } from '../utils/queryKeys'

// params : { magasin } pour se limiter à un magasin.
export const useTools = (params = {}) =>
  useQuery({
    queryKey: [...queryKeys.tools, 'list', params],
    queryFn: () => toolsService.getAll(params),
  })

export const useTool = (id) =>
  useQuery({ queryKey: [...queryKeys.tools, 'detail', id], queryFn: () => toolsService.getById(id) })
