import { apiClient } from './apiClient'

const toUser = ({ data }) => data.user

export const usersService = {
  getAll: () => apiClient.get('/users').then(({ data }) => data.users),
  create: (payload) => apiClient.post('/users', payload).then(toUser),
  update: ({ id, ...payload }) => apiClient.patch(`/users/${id}`, payload).then(toUser),
  setRole: ({ id, ...payload }) => apiClient.patch(`/users/${id}/role`, payload).then(toUser),
  setActive: ({ id, active }) =>
    apiClient.patch(`/users/${id}/${active ? 'activer' : 'desactiver'}`).then(toUser),
  assignStore: ({ id, magasin }) =>
    apiClient.patch(`/admin/gestionnaires/${id}/magasin`, { magasin }).then(toUser),
}
