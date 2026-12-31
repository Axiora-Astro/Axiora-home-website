import { clearSession, saveSession } from '../lib/auth';

export const API_URL = import.meta.env.PUBLIC_API_URL || 'https://api.axiora.software';

const CALLBACK_KEY = 'desktop_callback';
const CALLBACK_PATH = '/api/v1/sessions/desktop/oauth/callback';
const KNOWN_BACKENDS = ['https://api.axiora.software', 'https://axiora-backend-production.up.railway.app', new URL(API_URL).origin];

/** A desktop login sends the user's token to the callback, so only our own backend may receive it. */
function trustedCallback(raw: string | null): URL | null {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return KNOWN_BACKENDS.includes(url.origin) && url.pathname === CALLBACK_PATH ? url : null;
  } catch {
    return null;
  }
}

export function rememberDesktopLogin(raw: string | null): boolean {
  const url = trustedCallback(raw);
  if (url) localStorage.setItem(CALLBACK_KEY, url.href);
  else localStorage.removeItem(CALLBACK_KEY);
  return url !== null;
}

/** Hands the login to the desktop app if it asked for one. Returns false when it did not. */
export function finishDesktopLogin(accessToken: string): boolean {
  const url = trustedCallback(localStorage.getItem(CALLBACK_KEY));
  localStorage.removeItem(CALLBACK_KEY);
  if (!url) return false;
  url.searchParams.set('access_token', accessToken);
  window.location.href = url.href;
  return true;
}

function expired(token: string): boolean {
  try {
    const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(part)).exp * 1000 < Date.now() + 30_000;
  } catch {
    return false;
  }
}

export async function refresh(): Promise<string | null> {
  const token = localStorage.getItem('refresh_token');
  if (!token) return null;
  const res = await fetch(`${API_URL}/api/v1/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: token }),
  });
  if (!res.ok) {
    clearSession();
    return null;
  }
  const data = await res.json();
  localStorage.setItem('access_token', data.access_token);
  localStorage.setItem('refresh_token', data.refresh_token);
  return data.access_token;
}

/** The saved token, refreshed first if it has run out. Null means log in again. */
export async function currentToken(): Promise<string | null> {
  const token = localStorage.getItem('access_token');
  if (!token) return null;
  return expired(token) ? refresh() : token;
}

/** Null means the user has to log in again. */
export async function fetchWithAuth(path: string, options: RequestInit = {}): Promise<Response | null> {
  let token = await currentToken();
  if (!token) return null;
  const send = (t: string) =>
    fetch(`${API_URL}${path}`, { ...options, headers: { ...options.headers, Authorization: `Bearer ${t}` } });
  let res = await send(token);
  if (res.status === 401) {
    token = await refresh();
    if (!token) return null;
    res = await send(token);
  }
  return res;
}

/** Saves a Supabase session and makes sure a new user has a plan. */
export async function startSession(session: { access_token: string; refresh_token: string; user: any }) {
  saveSession(session.access_token, session.refresh_token, session.user);
  try {
    await fetch(`${API_URL}/api/v1/users/subscription/ensure`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${session.access_token}`, 'Content-Type': 'application/json' },
    });
  } catch {
    // A failure here must not block the login.
  }
}

export function displayName(user: any): string {
  const m = user?.user_metadata ?? {};
  return m.display_name || m.full_name || m.name || user?.email?.split('@')[0] || 'Account';
}

/** An uploaded photo, or the one that came with a Google login. */
export function photoUrl(user: any): string | undefined {
  const m = user?.user_metadata ?? {};
  return m.photo_url || m.picture || m.avatar_url;
}
