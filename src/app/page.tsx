import { columns } from './data/azure';
import { catalogMetadata } from '@/lib/catalog-metadata';

const serviceCount = columns.reduce((count, column) => count + column.items.length, 0);

export const metadata = catalogMetadata(
  'Azure Periodic Table by Infracodebase',
  `Explore ${serviceCount} Azure resources. Look up naming rules, private endpoint DNS, and Terraform, Bicep, and ARM examples. Connect your AI agent through MCP.`,
  '/',
);

export default function Page() {
  return null;
}
