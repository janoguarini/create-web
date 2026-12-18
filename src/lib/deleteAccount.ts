/**
 * Deletes an account from the website with the same `delete-account` function the app uses.
 * The session lives only in memory until the page is closed: nothing is stored in the browser.
 */
export interface Backend {
  url: string;
  anonKey: string;
}

/** Why it failed. The form shows the message of each reason in the page's language. */
export type DeletionReason = 'offline' | 'generic' | 'attempts' | 'unconfirmed' | 'credentials' | 'expired' | 'admin' | 'apple';

export class DeletionError extends Error {
  code: DeletionReason;
  constructor(code: DeletionReason) {
    super(code);
    this.code = code;
  }
}

async function post(url: string, headers: Record<string, string>, body: unknown, request: typeof fetch) {
  let res: Response;
  try {
    res = await request(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
  } catch {
    throw new DeletionError('offline');
  }
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return { ok: res.ok, status: res.status, data };
}

/** Checks the member's email and password. Returns a short-lived access token. */
export async function signIn(b: Backend, email: string, password: string, request: typeof fetch = fetch): Promise<string> {
  const r = await post(`${b.url}/auth/v1/token?grant_type=password`, { apikey: b.anonKey }, { email: email.trim(), password }, request);
  if (r.ok && typeof r.data.access_token === 'string') return r.data.access_token;
  if (r.status === 429) throw new DeletionError('attempts');
  if (r.data.error_code === 'email_not_confirmed') throw new DeletionError('unconfirmed');
  if (r.data.error_code === 'invalid_credentials') throw new DeletionError('credentials');
  throw new DeletionError('generic');
}

/** Deletes the signed-in account. The server refuses without the explicit confirmation. */
export async function deleteAccount(b: Backend, token: string, request: typeof fetch = fetch): Promise<void> {
  const r = await post(`${b.url}/functions/v1/delete-account`, { apikey: b.anonKey, Authorization: `Bearer ${token}` }, { confirm: 'DELETE' }, request);
  if (r.ok && r.data.deleted === true) return;
  if (r.status === 401) throw new DeletionError('expired');
  const error = r.data.error as { code?: string } | undefined;
  if (error?.code === 'admin_account') throw new DeletionError('admin');
  if (error?.code?.startsWith('apple')) throw new DeletionError('apple');
  throw new DeletionError('generic');
}

export function isConfirmed(text: string): boolean {
  return text.trim().toUpperCase() === 'DELETE';
}
