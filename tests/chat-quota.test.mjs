import assert from 'node:assert/strict';
import test from 'node:test';
import { reserveChat } from '../src/server/chat-quota.ts';

test('visitor limits survive new requests and reset at the minute and UTC day boundaries', async t => {
  delete process.env.VERCEL;
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  let now = Date.UTC(2026, 0, 1, 12);
  t.mock.method(Date, 'now', () => now);
  const request = { socket: { remoteAddress: '127.0.0.1' }, headers: {} };
  for (let minute = 0; minute < 4; minute++) {
    const results = await Promise.all(Array.from({ length: 6 }, () => reserveChat(request)));
    assert.deepEqual(results, [0, 0, 0, 0, 0, 60]);
    now += 60_000;
  }
  assert.equal(await reserveChat(request), 24 * 3600 - (now / 1000) % (24 * 3600));
  now += 86400_000;
  assert.equal(await reserveChat(request), 0);
});

test('hosted chat requires a trusted visitor address and a working shared store', async t => {
  process.env.VERCEL = '1';
  const request = { headers: { 'x-forwarded-for': '127.0.0.1' }, socket: { remoteAddress: '127.0.0.1' } };
  await assert.rejects(() => reserveChat(request), /trusted client/);
  request.headers['x-vercel-forwarded-for'] = '192.0.2.1';
  await assert.rejects(() => reserveChat(request), /Missing quota store/);
  process.env.UPSTASH_REDIS_REST_URL = 'https://quota.example';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'test';
  t.mock.method(globalThis, 'fetch', async () => Response.json({ error: 'unavailable' }));
  await assert.rejects(() => reserveChat(request), /Invalid quota response/);
});
