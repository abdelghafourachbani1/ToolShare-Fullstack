import axios from 'axios';
import { getAccessToken, setAccessToken, clearAccessToken } from './authToken';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export class ApiError extends Error {
  constructor(message, { status = null, code = null, details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

let refreshRequest = null;

async function refreshAccessToken() {
  if (!refreshRequest) {
    refreshRequest = axios
      .post(`${baseURL}/auth/refresh`, {}, { withCredentials: true })
      .then((res) => {
        const nextToken =
          res.data?.accessToken || res.data?.token || res.data?.data?.accessToken || null;
        if (!nextToken) {
          throw new Error('Refresh response did not include an access token');
        }
        setAccessToken(nextToken);
        return nextToken;
      })
      .finally(() => {
        refreshRequest = null;
      });
  }
  return refreshRequest;
}

function normalizeApiError(error) {
  if (error instanceof ApiError) return error;

  if (error?.response) {
    const { status, data } = error.response;
    const message =
      data?.message ||
      data?.error ||
      (Array.isArray(data?.errors) && data.errors.map((e) => e.msg || e.message).join(', ')) ||
      error.message ||
      `Request failed with status ${status}`;

    return new ApiError(message, {
      status,
      code: data?.code || null,
      details: data?.errors || data?.details || null,
    });
  }

  if (error?.request) {
    return new ApiError('Unable to reach the server. Check your network connection.', {
      code: 'NETWORK_ERROR',
    });
  }

  return new ApiError(error?.message || 'Unexpected error occurred');
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error?.config;
    const status = error?.response?.status;
    const isAuthEndpoint =
      originalRequest?.url?.includes('/auth/login') ||
      originalRequest?.url?.includes('/auth/refresh') ||
      originalRequest?.url?.includes('/auth/logout');

    if (status === 401 && originalRequest && !originalRequest._retry && !isAuthEndpoint) {
      originalRequest._retry = true;

      try {
        const newToken = await refreshAccessToken();
        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        clearAccessToken();
        window.dispatchEvent(new CustomEvent('auth:unauthorized'));
        return Promise.reject(normalizeApiError(refreshError));
      }
    }

    if (status === 401 && isAuthEndpoint && !originalRequest?.url?.includes('/auth/login')) {
      clearAccessToken();
      window.dispatchEvent(new CustomEvent('auth:unauthorized'));
    }

    return Promise.reject(normalizeApiError(error));
  }
);