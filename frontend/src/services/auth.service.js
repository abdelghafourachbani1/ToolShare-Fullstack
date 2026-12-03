import { apiClient } from './apiClient'

export const authService = {
  login: (credentials) => apiClient.post('/auth/login', credentials).then(({ data }) => data),
  register: (payload) => apiClient.post('/auth/register', payload).then(({ data }) => data),
  getProfile: () => apiClient.get('/auth/me').then(({ data }) => data.user),
}
