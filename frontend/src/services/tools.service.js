import { apiClient } from './apiClient'
import { fetchAllPages } from './fetchAllPages'

const toTool = ({ data }) => data.materiel

const getPage = (params) =>
  apiClient
    .get('/materiels', { params })
    .then(({ data }) => ({ items: data.materiels, pagination: data.pagination }))

export const toolsService = {
  getAll: (params) => fetchAllPages(getPage, params),
  getById: (id) => apiClient.get(`/materiels/${id}`).then(toTool),
  create: (payload) => apiClient.post('/materiels', payload).then(toTool),
  update: ({ id, ...payload }) => apiClient.patch(`/materiels/${id}`, payload).then(toTool),
  // L'API retire le matériel du catalogue sans effacer son historique.
  remove: (id) => apiClient.patch(`/materiels/${id}/desactiver`).then(toTool),
  setAvailable: ({ id, available }) =>
    apiClient.patch(`/materiels/${id}/${available ? 'remise-en-service' : 'indisponible'}`).then(toTool),
}
