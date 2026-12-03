import { apiClient } from './apiClient'

const toStore = ({ data }) => data.magasin

export const storesService = {
  getAll: () => apiClient.get('/magasins').then(({ data }) => data.magasins),
  getById: (id) => apiClient.get(`/magasins/${id}`).then(toStore),
  create: (payload) => apiClient.post('/magasins', payload).then(toStore),
  update: ({ id, ...payload }) => apiClient.patch(`/magasins/${id}`, payload).then(toStore),
  // L'API ne supprime pas un magasin : elle le désactive pour conserver l'historique.
  setActive: ({ id, active }) =>
    apiClient.patch(`/magasins/${id}/${active ? 'activer' : 'desactiver'}`).then(toStore),
}
