import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const endpoint = new URL(process.argv[2] ?? 'http://localhost:3000/api/mcp');
const client = new Client({ name: 'catalog-smoke-test', version: '1.0.0' });
try {
  await client.connect(new StreamableHTTPClientTransport(endpoint));
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(tool => tool.name).sort(), ['get_resource', 'search_resources']);
  const search = await client.callTool({ name: 'search_resources', arguments: { query: 'Azure Files' } });
  const share = search.structuredContent.matches.find(match => match.id === 'azure-files-share');
  assert.ok(share);
  const detail = await client.callTool({ name: 'get_resource', arguments: { id: share.id, cloud: 'Government', example: 'terraform' } });
  assert.equal(detail.structuredContent.privateEndpoints.target, 'Microsoft.Storage/storageAccounts');
  assert.deepEqual(Object.keys(detail.structuredContent.privateEndpoints.records), ['Government']);
  assert.ok(detail.structuredContent.privateEndpoints.records.Government.some(row => row.zones.includes('privatelink.file.core.usgovcloudapi.net')));
  assert.ok(detail.structuredContent.example.code?.length);
  const unknown = await client.callTool({ name: 'get_resource', arguments: { id: 'unknown-service' } });
  assert.equal(unknown.isError, true);
  console.log('Verified MCP discovery, search, DNS, example retrieval and missing resource handling at', endpoint.href);
} finally {
  await client.close();
}
