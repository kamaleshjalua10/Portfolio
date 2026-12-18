// Single-admin authentication configuration.
// Regular visitors only view the portfolio; only this specific email & password grants admin access.
export const ADMIN_CREDENTIALS = {
  email: 'kamalesh1020jalua@gmail.com',
  password: 'jalua@12345',
};

const ADMIN_SESSION_KEY = 'codecraft_admin_session_v1';

export function verifyAdminCredentials(email, password) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  return (
    normalizedEmail === ADMIN_CREDENTIALS.email.toLowerCase() &&
    password === ADMIN_CREDENTIALS.password
  );
}

export function getSavedAdminSession() {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'authenticated';
  } catch {
    return false;
  }
}

export function saveAdminSession(isLoggedIn) {
  try {
    if (isLoggedIn) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'authenticated');
    } else {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
}
