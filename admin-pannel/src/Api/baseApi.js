import axios from 'axios';

export const AUTH_STORAGE_KEY = 'abhikarm_admin_session';

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  'http://localhost:5000/api'
).replace(/\/$/, '');

export function getStoredAuthToken() {
  const raw =
    localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw)?.token || null;
  } catch {
    return null;
  }
}

const baseApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

baseApi.interceptors.request.use(
  (config) => {
    const token = getStoredAuthToken();
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

baseApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const serverData = error?.response?.data;
    const message =
      serverData?.message ||
      (error?.request && !error?.response
        ? 'Unable to reach backend server. Make sure backend is running on port 5000.'
        : 'Request failed. Please try again.');

    const normalizedError = new Error(message);
    normalizedError.status = error?.response?.status || null;
    normalizedError.errors = serverData?.errors || null;

    return Promise.reject(normalizedError);
  }
);

export default baseApi;
