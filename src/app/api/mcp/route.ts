import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { createCatalogServer } from '@/server/catalog-mcp';

import { track } from '@vercel/analytics/server';
import { after } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return new Response(null, { status: 403 });
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 65536) {
      await reader.cancel();
      return new Response(null, { status: 413 });
    }
    chunks.push(value);
  }
  // Allow the response to complete independently of analytics delivery.
  function record(event: string, properties?: Record<string, string>) {
    after(() => track(event, properties, { headers: {
      'user-agent': request.headers.get('user-agent') ?? '',
      'x-forwarded-for': request.headers.get('x-vercel-forwarded-for') ?? '',
    } }));
  }
  const server = createCatalogServer(tool => record('MCP lookup', { tool }));
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  try {
    await server.connect(transport);
    const response = await transport.handleRequest(new Request(request.url, {
      method: 'POST', headers: request.headers, body: Buffer.concat(chunks).toString('utf8'),
    }));
    if (response.ok && server.server.getClientVersion()) record('MCP connected');
    return response;
  } finally {
    await server.close();
  }
}
