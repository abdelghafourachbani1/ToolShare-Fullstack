import { useQuery } from '@tanstack/react-query'
import { healthService } from '../services/health.service'
import { queryKeys } from '../utils/queryKeys'

export const useApiHealth = () => useQuery({ queryKey: queryKeys.health, queryFn: healthService.check })
