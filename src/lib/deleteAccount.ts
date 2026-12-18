/**
 * Deletes an account from the website with the same `delete-account` function the app uses.
 * The session lives only in memory until the page is closed: nothing is stored in the browser.
 */
export interface Backend {
  url: string;
  anonKey: string;
}

export class DeletionError extends Error {}

const OFFLINE = 'We couldn’t connect. Check your internet and try again.';
const GENERIC = 'Something went wrong. Please try again in a moment, or ask us by email.';

async function post(url: string, headers: Record<string, string>, body: unknown, request: typeof fetch) {
  let res: Response;
  try {
    res = await request(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
  } catch {
    throw new DeletionError(OFFLINE);
  }
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return { ok: res.ok, status: res.status, data };
}

/** Checks the member's email and password. Returns a short-lived access token. */
export async function signIn(b: Backend, email: string, password: string, request: typeof fetch = fetch): Promise<string> {
  const r = await post(`${b.url}/auth/v1/token?grant_type=password`, { apikey: b.anonKey }, { email: email.trim(), password }, request);
  if (r.ok && typeof r.data.access_token === 'string') return r.data.access_token;
  if (r.status === 429) throw new DeletionError('Too many attempts. Wait a few minutes and try again.');
  if (r.data.error_code === 'email_not_confirmed') throw new DeletionError('Confirm your email first with the link we sent you.');
  if (r.data.error_code === 'invalid_credentials') throw new DeletionError('That email and password don’t match. If you joined with Apple or Google, use one of the other options on this page.');
  throw new DeletionError(GENERIC);
}

/** Deletes the signed-in account. The server refuses without the explicit confirmation. */
export async function deleteAccount(b: Backend, token: string, request: typeof fetch = fetch): Promise<void> {
  const r = await post(`${b.url}/functions/v1/delete-account`, { apikey: b.anonKey, Authorization: `Bearer ${token}` }, { confirm: 'DELETE' }, request);
  if (r.ok && r.data.deleted === true) return;
  if (r.status === 401) throw new DeletionError('Your session expired and nothing was deleted. Reload the page and sign in again.');
  const error = r.data.error as { code?: string } | undefined;
  if (error?.code === 'admin_account') throw new DeletionError('Staff accounts must be removed by an administrator.');
  if (error?.code?.startsWith('apple')) throw new DeletionError('This account uses Sign in with Apple, so Apple must confirm on your iPhone: open CREATE, then Profile, All settings, Delete account.');
  throw new DeletionError(GENERIC);
}

export function isConfirmed(text: string): boolean {
  return text.trim().toUpperCase() === 'DELETE';
}
