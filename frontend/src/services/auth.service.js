import { apiClient, PROFILE_PATH } from './apiClient'

export const authService = {
  login: (credentials) => apiClient.post('/auth/login', credentials).then(({ data }) => data),
  register: (payload) => apiClient.post('/auth/register', payload).then(({ data }) => data),
  getProfile: () => apiClient.get(PROFILE_PATH).then(({ data }) => data.user),
}
