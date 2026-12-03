import { apiClient } from './apiClient'
import { fetchAllPages } from './fetchAllPages'

const toReservation = ({ data }) => data.reservation

const getPage = (path) => (params) =>
  apiClient
    .get(path, { params })
    .then(({ data }) => ({ items: data.reservations, pagination: data.pagination }))

export const reservationsService = {
  // Gestionnaire : son magasin. Administrateur : tous les magasins. Le filtrage est fait par l'API.
  getAll: (params) => fetchAllPages(getPage('/reservations'), params),
  getMine: (params) => fetchAllPages(getPage('/reservations/mes-reservations'), params),
  checkAvailability: (params) =>
    apiClient.get('/reservations/disponibilite', { params }).then(({ data }) => data.disponible),
  create: (payload) => apiClient.post('/reservations', payload).then(toReservation),
  cancel: (id) => apiClient.patch(`/reservations/${id}/annuler`).then(toReservation),
  confirm: (id) => apiClient.patch(`/reservations/${id}/confirmer`).then(toReservation),
  refuse: (id) => apiClient.patch(`/reservations/${id}/refuser`).then(toReservation),
  handOver: (id) => apiClient.patch(`/reservations/${id}/remise`).then(toReservation),
  returnTool: ({ id, etatConstate }) =>
    apiClient.patch(`/reservations/${id}/retour`, { etatConstate }).then(toReservation),
}
