import baseApi from './baseApi';

export async function loginRequest({ email, password, remember }) {
  const { data } = await baseApi.post('/auth/login', { email, password, remember });
  return data;
}

export async function fetchCurrentAdmin(token) {
  const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  const { data } = await baseApi.get('/auth/me', config);
  return data;
}

export async function logoutRequest(token) {
  const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  const { data } = await baseApi.post('/auth/logout', {}, config);
  return data;
}
