import { apiClient } from './axiosClient';

const unwrap = (res) => res.data;

export const authService = {
  login: (credentials) => apiClient.post('/auth/login', credentials).then(unwrap),
  register: (payload) => apiClient.post('/auth/register', payload).then(unwrap),
  refresh: () => apiClient.post('/auth/refresh').then(unwrap),
  logout: () => apiClient.post('/auth/logout').then(unwrap),
  getProfile: () => apiClient.get('/auth/me').then(unwrap),
};

export const storesService = {
  getAll: (params = {}) => apiClient.get('/stores', { params }).then(unwrap),
  getById: (storeId) => apiClient.get(`/stores/${storeId}`).then(unwrap),
  create: (payload) => apiClient.post('/stores', payload).then(unwrap),
  update: (storeId, payload) => apiClient.patch(`/stores/${storeId}`, payload).then(unwrap),
  remove: (storeId) => apiClient.delete(`/stores/${storeId}`).then(unwrap),
};

export const equipmentService = {
  getAll: (params = {}) => apiClient.get('/equipment', { params }).then(unwrap),
  getById: (equipmentId) => apiClient.get(`/equipment/${equipmentId}`).then(unwrap),
  checkAvailability: (equipmentId, params = {}) =>
    apiClient.get(`/equipment/${equipmentId}/availability`, { params }).then(unwrap),
  create: (payload) => apiClient.post('/equipment', payload).then(unwrap),
  update: (equipmentId, payload) => apiClient.patch(`/equipment/${equipmentId}`, payload).then(unwrap),
  remove: (equipmentId) => apiClient.delete(`/equipment/${equipmentId}`).then(unwrap),
};

export const reservationsService = {
  getAll: (params = {}) => apiClient.get('/reservations', { params }).then(unwrap),
  getMine: (params = {}) => apiClient.get('/reservations/me', { params }).then(unwrap),
  getById: (reservationId) => apiClient.get(`/reservations/${reservationId}`).then(unwrap),
  create: (payload) => apiClient.post('/reservations', payload).then(unwrap),
  updateStatus: (reservationId, status) =>
    apiClient.patch(`/reservations/${reservationId}/status`, { status }).then(unwrap),
  cancel: (reservationId, reason = '') =>
    apiClient.patch(`/reservations/${reservationId}/cancel`, { reason }).then(unwrap),
  remove: (reservationId) => apiClient.delete(`/reservations/${reservationId}`).then(unwrap),
};

export const usersService = {
  getAll: (params = {}) => apiClient.get('/users', { params }).then(unwrap),
  updateRole: (userId, role) => apiClient.patch(`/users/${userId}/role`, { role }).then(unwrap),
};