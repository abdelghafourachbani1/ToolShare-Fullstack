import { apiClient } from './apiClient'

export const healthService = {
  check: () => apiClient.get('/health').then(({ data }) => data),
}
