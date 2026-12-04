import { createHash } from 'node:crypto';
import { isIP } from 'node:net';
import type { NextApiRequest } from 'next';

const perVisitor = 5;
const perVisitorDaily = 20;
const minute = 60;
const day = 86400;

// Check all counters before incrementing any. Redis runs the script atomically.
const reserve = `
for i = 1, #KEYS do
  if tonumber(redis.call('GET', KEYS[i]) or 0) >= tonumber(ARGV[i]) then
    return tonumber(ARGV[i + #KEYS])
  end
end
for i = 1, #KEYS do
  local count = redis.call('INCR', KEYS[i])
  if count == 1 then redis.call('EXPIRE', KEYS[i], ARGV[i + #KEYS]) end
end
return 0`;

const localCounts = new Map<string, { count: number; until: number }>();

export async function reserveChat(req: NextApiRequest): Promise<number> {
  const local = !process.env.VERCEL && ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress || '');
  const header = req.headers['x-vercel-forwarded-for'];
  const address = process.env.VERCEL
    ? (typeof header === 'string' ? header.split(',')[0].trim() : '')
    : req.socket.remoteAddress || '';
  if (!isIP(address)) throw new Error('Missing trusted client address');

  const now = Math.floor(Date.now() / 1000);
  const untilMidnight = day - now % day;
  const ttl = [minute - now % minute, untilMidnight];
  const limits = [perVisitor, perVisitorDaily];
  const id = createHash('sha256').update(address).digest('hex');
  const keys = [
    `azpt:chat:minute:${Math.floor(now / minute)}:{${id}}`,
    `azpt:chat:visitor-day:${Math.floor(now / day)}:{${id}}`,
  ];
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (local && !url && !token) {
    for (const [key, entry] of localCounts) if (entry.until <= now) localCounts.delete(key);
    for (const [i, key] of keys.entries()) {
      if ((localCounts.get(key)?.count || 0) >= limits[i]) return ttl[i];
    }
    keys.forEach((key, i) => localCounts.set(key, { count: (localCounts.get(key)?.count || 0) + 1, until: now + ttl[i] }));
    return 0;
  }
  if (!url?.startsWith('https://') || !token) throw new Error('Missing quota store');
  const result = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(['EVAL', reserve, keys.length, ...keys, ...limits, ...ttl]),
    signal: AbortSignal.timeout(3000),
    redirect: 'error',
    cache: 'no-store',
  });
  if (!result.ok) throw new Error('Quota store unavailable');
  const data = await result.json();
  if (![0, ...ttl].includes(data.result)) throw new Error('Invalid quota response');
  return data.result;
}
