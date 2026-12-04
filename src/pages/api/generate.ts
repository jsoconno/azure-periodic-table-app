import type { NextApiRequest, NextApiResponse } from 'next';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { columns } from '@/app/data/azure';
import { reserveChat } from '@/server/chat-quota';

export const config = { api: { bodyParser: { sizeLimit: '8kb' } } };
const services = new Map(columns.flatMap(column => column.items).map(item => [item.id, item]));

export default async function generate(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') return res.status(415).end();
  if (req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).end();
  const { serviceId, question } = req.body ?? {};
  const service = services.get(serviceId);
  if (!service || typeof question !== 'string' || !question.trim() || question.length > 1200) {
    return res.status(400).json({ error: 'Select an Azure service and enter a question of up to 1,200 characters.' });
  }
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'Chat is currently unavailable.' });
  try {
    const retry = await reserveChat(req);
    if (retry) {
      res.setHeader('Retry-After', retry);
      return res.status(429).json({ error: 'The chat limit has been reached. Please try again later.' });
    }
  } catch {
    return res.status(503).json({ error: 'Chat is currently unavailable.' });
  }

  const disconnect = new AbortController();
  const onClose = () => disconnect.abort();
  res.once('close', onClose);
  try {
    const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.any([disconnect.signal, AbortSignal.timeout(30000)]),
      body: JSON.stringify({
        model: 'gpt-4o', stream: true, temperature: 0.2, max_tokens: 600,
        messages: [
          { role: 'system', content: `Answer concise questions about Azure ${service.name}. Decline unrelated requests. Use markdown. Microsoft Learn reference: ${service.learnUrl}` },
          { role: 'user', content: question.trim() },
        ],
      }),
    });
    if (!upstream.ok || !upstream.body) {
      console.error('OpenAI chat failed', upstream.status);
      await upstream.body?.cancel();
      return res.status(502).json({ error: 'Chat is temporarily unavailable.' });
    }
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store, no-transform');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders();
    await pipeline(Readable.from(upstream.body as unknown as AsyncIterable<Uint8Array>), res);
  } catch {
    if (!res.headersSent && !res.destroyed) res.status(502).json({ error: 'Chat was interrupted. Please try again.' });
  } finally {
    res.off('close', onClose);
  }
}
