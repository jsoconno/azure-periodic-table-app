import { catalogMetadata } from '@/lib/catalog-metadata';
import { columns } from '@/app/data/azure';
import { getPrivateEndpoints } from '@/app/data/private-endpoints';
import ServicePage from '@/components/service-page';
import { readExample } from '@/server/catalog-example';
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
  const description = service.lifecycle ? service.lifecycle + ' ' + service.description : service.description;
  return catalogMetadata(title, description, `/resource/${id}`);
}

export default async function Page({ params }: RouteProps) {
  const { id } = await params;
  const service = services.find(item => item.id === id);
  if (!service) notFound();
  const [terraformCode, bicepCode, armCode] = await Promise.all([
    readExample(service.id, 'terraform'),
    readExample(service.id, 'bicep'),
    readExample(service.id, 'arm'),
  ]);
  return <ServicePage endpoints={getPrivateEndpoints(service)} activeElement={{ ...service, terraformCode, bicepCode, armCode }} />;
}
