import { columns } from '@/app/data/azure';
import { getPrivateEndpoints } from '@/app/data/private-endpoints';
import ServicePage from '@/components/service-page';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams() {
  return columns.flatMap(column => column.items.map(({ id }) => ({ id })));
}

const services = columns.flatMap(column => column.items);
type RouteProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: RouteProps) {
  const { id } = await params;
  const service = services.find(item => item.id === id);
  if (!service) notFound();
  const title = `${service.name} | Azure Periodic Table by Infracodebase`;
  return { title, description: service.description, openGraph: { title, description: service.description } };
}

async function readExample(id: string, directory: string, extension: string) {
  try {
    return await readFile(path.join(process.cwd(), 'public/azure/code', directory, id + extension), 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return '';
    throw error;
  }
}

export default async function Page({ params }: RouteProps) {
  const { id } = await params;
  const service = services.find(item => item.id === id);
  if (!service) notFound();
  const [terraformCode, bicepCode, armCode] = await Promise.all([
    readExample(service.id, 'terraform', '.tf'),
    readExample(service.id, 'bicep', '.bicep'),
    readExample(service.id, 'arm', '.json'),
  ]);
  return <ServicePage endpoints={getPrivateEndpoints(service)} activeElement={{ ...service, terraformCode, bicepCode, armCode }} />;
}
