import axios from 'axios';

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
).replace(/\/$/, '');

const baseApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

baseApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const serverData = error?.response?.data;
    const message =
      serverData?.message ||
      (error?.request && !error?.response
        ? 'Unable to connect to the server. Please try again later.'
        : 'Something went wrong. Please try again.');

    const normalizedError = new Error(message);
    normalizedError.status = error?.response?.status || null;
    normalizedError.errors = serverData?.errors || null;

    return Promise.reject(normalizedError);
  }
);

export default baseApi;
