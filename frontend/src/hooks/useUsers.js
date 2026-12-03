import { useQuery } from '@tanstack/react-query'
import { usersService } from '../services/users.service'
import { queryKeys } from '../utils/queryKeys'
import { useApiMutation } from './useApiMutation'

export const useUsers = () => useQuery({ queryKey: queryKeys.users, queryFn: usersService.getAll })

const USER_KEYS = [queryKeys.users]

export const useAssignStore = () => useApiMutation(usersService.assignStore, USER_KEYS)
export const useCreateUser = () => useApiMutation(usersService.create, USER_KEYS)
export const useUpdateUser = () => useApiMutation(usersService.update, USER_KEYS)
export const useSetUserRole = () => useApiMutation(usersService.setRole, USER_KEYS)
export const useSetUserActive = () => useApiMutation(usersService.setActive, USER_KEYS)
