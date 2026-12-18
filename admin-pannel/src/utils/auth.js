const AUTH_STORAGE_KEY = 'abhikarm_admin_session';

export const DEMO_ADMIN_CREDENTIALS = {
  email: 'abhikarms@gmail.com',
  password: 'admin@123',
};

export function getAdminSession() {
  const raw =
    localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return Boolean(getAdminSession()?.email);
}

export function loginAdmin({ email, password, remember }) {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !password.trim()) {
    return { ok: false, message: 'Please enter both email address and password.' };
  }

  const isDemoValid =
    cleanEmail === DEMO_ADMIN_CREDENTIALS.email &&
    password === DEMO_ADMIN_CREDENTIALS.password;

  if (!isDemoValid) {
    return {
      ok: false,
      message: 'Invalid email or password. Please check your credentials and try again.',
    };
  }

  const session = {
    email: cleanEmail,
    name: 'Ar. Admin Studio',
    role: 'Principal Administrator',
    loggedInAt: new Date().toISOString(),
  };

  localStorage.removeItem(AUTH_STORAGE_KEY);
  sessionStorage.removeItem(AUTH_STORAGE_KEY);

  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));

  return { ok: true, session };
}

export function logoutAdmin() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  sessionStorage.removeItem(AUTH_STORAGE_KEY);
}
