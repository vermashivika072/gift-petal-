const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';
const SESSION_KEY = 'gift-petals-auth';

function isBrowser() {
  return typeof window !== 'undefined';
}

function parseStoredJson(value) {
  if (!value) return null;

  try {
    return JSON.parse(value);
  } catch (error) {
    return null;
  }
}

export function clearSession() {
  if (!isBrowser()) return;

  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('userEmail');
}

export function saveSession(session) {
  if (!isBrowser() || !session?.token || !session?.user) return;

  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  localStorage.setItem('token', session.token);
  localStorage.setItem('user', JSON.stringify(session.user));
  localStorage.setItem('isLoggedIn', 'true');
  localStorage.setItem('userEmail', session.user.email || '');
}

export function getSession() {
  if (!isBrowser()) return null;

  const storedSession = parseStoredJson(localStorage.getItem(SESSION_KEY));
  if (storedSession?.token && storedSession?.user) {
    return storedSession;
  }

  const token = localStorage.getItem('token');
  const user = parseStoredJson(localStorage.getItem('user'));

  if (token && user) {
    const legacySession = { token, user };
    saveSession(legacySession);
    return legacySession;
  }

  return null;
}

export function getToken() {
  return getSession()?.token || null;
}

export function getUser() {
  return getSession()?.user || null;
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function isVendor(user = getUser()) {
  return ['vendor', 'admin'].includes(user?.role);
}

function buildRequestError(data, fallbackMessage, status) {
  const error = new Error(data?.error || fallbackMessage);
  error.status = status;
  error.data = data;
  return error;
}

async function requestJson(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw buildRequestError(data, 'Request failed', response.status);
  }

  return data;
}

export async function loginUser({ email, password, expectedRole } = {}) {
  const payload = { email, password };

  if (expectedRole) {
    payload.expectedRole = expectedRole;
  }

  const data = await requestJson('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  saveSession({ token: data.token, user: data.user });
  return data.user;
}

export async function registerUser({ name, email, password } = {}) {
  const data = await requestJson('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });

  saveSession({ token: data.token, user: data.user });
  return data.user;
}

export async function getCurrentUser() {
  const session = getSession();
  if (!session?.token) {
    return null;
  }

  try {
    const data = await requestJson('/api/auth/me', {
      headers: {
        Authorization: `Bearer ${session.token}`,
      },
    });

    const nextSession = { token: session.token, user: data.user };
    saveSession(nextSession);
    return data.user;
  } catch (error) {
    if (error.status === 401) {
      clearSession();
      return null;
    }

    throw error;
  }
}

export async function authFetch(path, options = {}) {
  const token = getToken();
  const headers = { ...(options.headers || {}) };
  const isFormData = isBrowser() && typeof FormData !== 'undefined' && options.body instanceof FormData;

  if (!isFormData && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });
}

export function logout(redirectTo = '/login') {
  clearSession();

  if (isBrowser()) {
    window.location.href = redirectTo;
  }
}

export { API_URL };
