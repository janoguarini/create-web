'use client';

import { useState, type FormEvent } from 'react';
import type { Dict } from '@/i18n/en';
import { type Backend, deleteAccount, DeletionError, isConfirmed, signIn } from '@/lib/deleteAccount';

/** Sign in, confirm, delete. The password and the session are never stored. */
export function DeleteForm({ backend, t }: { backend: Backend; t: Dict['deleteForm'] }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(event: FormEvent, action: () => Promise<void>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (e) {
      setError(t.errors[e instanceof DeletionError ? e.code : 'generic']);
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div role="status">
        <p><strong>{t.done}</strong></p>
        <p>{t.doneText}</p>
      </div>
    );
  }

  if (!token) {
    return (
      <form method="post" onSubmit={(e) => void run(e, async () => { setToken(await signIn(backend, email, password)); setPassword(''); })}>
        <label>{t.email}<input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>{t.password}<input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error ? <p className="error" role="alert">{error}</p> : null}
        <button type="submit" disabled={busy}>{busy ? t.checking : t.next}</button>
      </form>
    );
  }

  return (
    <form method="post" onSubmit={(e) => void run(e, async () => { await deleteAccount(backend, token); setToken(null); setDone(true); })}>
      <p>{t.aboutTo} <strong>{email.trim()}</strong></p>
      <label>{t.typeDelete}<input autoComplete="off" autoCapitalize="characters" autoFocus value={confirm} onChange={(e) => setConfirm(e.target.value)} /></label>
      {error ? <p className="error" role="alert">{error}</p> : null}
      <button type="submit" className="danger" disabled={busy || !isConfirmed(confirm)}>{busy ? t.deleting : t.submit}</button>
      <button type="button" className="plain" disabled={busy} onClick={() => { setToken(null); setConfirm(''); setError(null); }}>{t.keep}</button>
    </form>
  );
}
