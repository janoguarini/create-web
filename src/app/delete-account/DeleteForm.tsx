'use client';

import { useState, type FormEvent } from 'react';
import { type Backend, deleteAccount, DeletionError, isConfirmed, signIn } from '@/lib/deleteAccount';

/** Sign in, confirm, delete. The password and the session are never stored. */
export function DeleteForm({ backend }: { backend: Backend }) {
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
      setError(e instanceof DeletionError ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div role="status">
        <p><strong>Your account was deleted.</strong></p>
        <p>You can remove the app from your phone. If you have a subscription, cancel it in your store: it keeps renewing until you do.</p>
      </div>
    );
  }

  if (!token) {
    return (
      <form method="post" onSubmit={(e) => void run(e, async () => { setToken(await signIn(backend, email, password)); setPassword(''); })}>
        <label>Email<input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error ? <p className="error" role="alert">{error}</p> : null}
        <button type="submit" disabled={busy}>{busy ? 'Checking…' : 'Continue'}</button>
      </form>
    );
  }

  return (
    <form method="post" onSubmit={(e) => void run(e, async () => { await deleteAccount(backend, token); setToken(null); setDone(true); })}>
      <p>You’re about to permanently delete <strong>{email.trim()}</strong> and everything in it. This can’t be undone.</p>
      <label>Type DELETE to confirm<input autoComplete="off" autoCapitalize="characters" autoFocus value={confirm} onChange={(e) => setConfirm(e.target.value)} /></label>
      {error ? <p className="error" role="alert">{error}</p> : null}
      <button type="submit" className="danger" disabled={busy || !isConfirmed(confirm)}>{busy ? 'Deleting…' : 'Permanently delete my account'}</button>
      <button type="button" className="plain" disabled={busy} onClick={() => { setToken(null); setConfirm(''); setError(null); }}>Keep my account</button>
    </form>
  );
}
