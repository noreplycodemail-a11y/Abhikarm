import { AUTH_STORAGE_KEY } from '../Api/baseApi';
import { fetchCurrentAdmin, loginRequest, logoutRequest } from '../Api/authApi';

function readStoredAuth() {
  const raw =
    localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getAuthToken() {
  return readStoredAuth()?.token || null;
}

export function getAdminSession() {
  const stored = readStoredAuth();
  return stored?.user || null;
}

export function isAuthenticated() {
  const stored = readStoredAuth();
  return Boolean(stored?.token && stored?.user?.email);
}

export async function loginAdmin({ email, password, remember = true }) {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !password.trim()) {
    return { ok: false, message: 'Please enter both email address and password.' };
  }

  try {
    const response = await loginRequest({ email: cleanEmail, password, remember });
    const { token, user } = response.data || {};

    if (!token || !user) {
      return { ok: false, message: 'Invalid response received from authentication server.' };
    }

    localStorage.removeItem(AUTH_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_STORAGE_KEY);

    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ token, user }));

    return { ok: true, session: user, token };
  } catch (err) {
    return {
      ok: false,
      message: err.message || 'Invalid email or password.',
    };
  }
}

export async function verifyAdminSession() {
  const token = getAuthToken();
  if (!token) return false;

  try {
    const response = await fetchCurrentAdmin(token);
    const user = response.data?.user;
    if (!user) return false;

    const activeStorage = localStorage.getItem(AUTH_STORAGE_KEY)
      ? localStorage
      : sessionStorage;
    activeStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ token, user }));
    return true;
  } catch (err) {
    if (err.status === 401) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
      return false;
    }
    return true;
  }
}

export function logoutAdmin() {
  const token = getAuthToken();
  localStorage.removeItem(AUTH_STORAGE_KEY);
  sessionStorage.removeItem(AUTH_STORAGE_KEY);

  if (token) {
    logoutRequest(token).catch(() => {});
  }
}
