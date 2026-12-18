import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deleteAccount, isConfirmed, signIn } from './deleteAccount.ts';

const backend = { url: 'https://x.test', anonKey: 'anon' };
const reply = (status: number, body: unknown) => {
  const calls: { url: string; init: RequestInit }[] = [];
  const request = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return new Response(JSON.stringify(body), { status });
  }) as unknown as typeof fetch;
  return { request, calls };
};

test('signs in and returns the token', async () => {
  const { request, calls } = reply(200, { access_token: 't' });
  assert.equal(await signIn(backend, ' a@b.co ', 'pw', request), 't');
  assert.equal(calls[0].url, 'https://x.test/auth/v1/token?grant_type=password');
  assert.deepEqual(JSON.parse(String(calls[0].init.body)), { email: 'a@b.co', password: 'pw' });
});

test('explains a failed sign-in', async () => {
  await assert.rejects(signIn(backend, 'a', 'b', reply(400, { error_code: 'invalid_credentials' }).request), /don’t match/);
  await assert.rejects(signIn(backend, 'a', 'b', reply(429, {}).request), /Too many attempts/);
  const offline = (async () => { throw new TypeError('network'); }) as unknown as typeof fetch;
  await assert.rejects(signIn(backend, 'a', 'b', offline), /couldn’t connect/);
});

test('deletes with the member token and the explicit confirmation', async () => {
  const { request, calls } = reply(200, { deleted: true });
  await deleteAccount(backend, 'tok', request);
  assert.equal(calls[0].url, 'https://x.test/functions/v1/delete-account');
  assert.equal((calls[0].init.headers as Record<string, string>).Authorization, 'Bearer tok');
  assert.deepEqual(JSON.parse(String(calls[0].init.body)), { confirm: 'DELETE' });
});

test('never reports success unless the server confirms it', async () => {
  await assert.rejects(deleteAccount(backend, 't', reply(200, {}).request), /went wrong/);
  await assert.rejects(deleteAccount(backend, 't', reply(500, {}).request), /went wrong/);
  await assert.rejects(deleteAccount(backend, 't', reply(409, { error: { code: 'admin_account' } }).request), /administrator/);
  await assert.rejects(deleteAccount(backend, 't', reply(400, { error: { code: 'apple_code_required' } }).request), /iPhone/);
});

test('needs the word DELETE', () => {
  assert.equal(isConfirmed(' delete '), true);
  assert.equal(isConfirmed('yes'), false);
});
