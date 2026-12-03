import { useQuery } from '@tanstack/react-query'
import { toolsService } from '../services/tools.service'
import { queryKeys } from '../utils/queryKeys'
import { useApiMutation } from './useApiMutation'

// params : { magasin } pour se limiter à un magasin.
export const useTools = (params = {}) =>
  useQuery({
    queryKey: [...queryKeys.tools, 'list', params],
    queryFn: () => toolsService.getAll(params),
  })

export const useTool = (id) =>
  useQuery({ queryKey: [...queryKeys.tools, 'detail', id], queryFn: () => toolsService.getById(id) })

const TOOL_KEYS = [queryKeys.tools]

export const useCreateTool = () => useApiMutation(toolsService.create, TOOL_KEYS)
export const useUpdateTool = () => useApiMutation(toolsService.update, TOOL_KEYS)
export const useRemoveTool = () => useApiMutation(toolsService.remove, TOOL_KEYS)
export const useSetToolAvailable = () => useApiMutation(toolsService.setAvailable, TOOL_KEYS)
