import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod/v4';
import { columns } from '@/app/data/azure';
import { getPrivateEndpoints } from '@/app/data/private-endpoints';
import { readExample } from './catalog-example';

const catalog = columns.flatMap(column => column.items);
const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const page = (id: string) => 'https://www.azureperiodictable.com/resource/' + id;
const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function result(data: Record<string, unknown>) {
  return { structuredContent: data, content: [{ type: 'text' as const, text: JSON.stringify(data) }] };
}

type CatalogTool = 'search_resources' | 'get_resource';

export function createCatalogServer(onLookup: (tool: CatalogTool) => void) {
  const server = new McpServer({ name: 'azure-periodic-table', version: '1.0.0' });
  server.registerTool('search_resources', {
    description: 'Find Azure catalog entries by name, abbreviation, category or ARM type. Use a returned id with get_resource.',
    annotations,
    inputSchema: { query: z.string().trim().min(1).max(200), limit: z.number().int().min(1).max(30).default(10) },
  }, async ({ query, limit }) => {
    const term = normalize(query);
    const words = term.split(' ');
    const ranked = catalog.map(item => {
      const fields = [item.id, item.name, item.slug, [item.resource, item.entity].join('/'), item.category].map(normalize);
      const searchable = fields.join(' ') + ' ' + normalize(item.description);
      const score = !term ? 0 : fields.includes(term) ? 4 : fields.some(f => f.includes(term)) ? 3 :
        words.every(w => searchable.includes(w)) ? 1 : 0;
      return { item, score };
    }).filter(row => row.score).sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name));
    onLookup('search_resources');
    return result({ total: ranked.length, matches: ranked.slice(0, limit).map(({ item }) => ({
      id: item.id, name: item.name, category: item.category, abbreviation: item.slug, url: page(item.id),
    })) });
  });
  server.registerTool('get_resource', {
    description: 'Read naming, lifecycle, documentation and private endpoint guidance. Select a cloud or request one infrastructure code example.',
    annotations,
    inputSchema: {
      id: z.string().min(1).max(150),
      cloud: z.enum(['Commercial', 'Government', 'China']).optional(),
      example: z.enum(['terraform', 'bicep', 'arm']).optional(),
    },
  }, async ({ id, cloud, example }) => {
    const item = catalog.find(entry => entry.id === id);
    if (!item) return { isError: true, content: [{ type: 'text', text: 'Unknown catalog ID. Use search_resources to find a resource.' }] };
    const networking = getPrivateEndpoints(item);
    const clouds = networking?.clouds ?? {};
    const records = cloud ? { [cloud]: clouds[cloud] ?? [] } : clouds;
    const exampleCode = example && !/^(Retired|Discontinued)/.test(item.lifecycle ?? '') ? await readExample(item.id, example) : '';
    onLookup('get_resource');
    return result({
      id, name: item.name, category: item.category, description: item.description,
      armType: [item.resource, item.entity].filter(Boolean).join('/'), url: page(id),
      documentation: item.learnUrl, lifecycle: item.lifecycle,
      naming: { abbreviation: item.slug, length: item.length, restrictions: item.restrictions, scope: item.scope, source: item.namingSource },
      privateEndpoints: {
        target: networking?.target, relatedResource: networking?.related, records, guidance: networking?.note,
        coverage: 'An empty mapping means the catalog has no published DNS records for this selection. Consult the service guidance for support.',
        reference: 'https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns',
      },
      ...(example && { example: { format: example, code: exampleCode || null, note: item.exampleNote,
        schemaExcerpt: exampleCode.startsWith('resource symbolicname ') || (example === 'arm' && /"name":\s*"string"/.test(exampleCode) && !exampleCode.includes('"$schema"')) } }),
    });
  });
  return server;
}
