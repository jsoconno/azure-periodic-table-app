import { columns } from '@/app/data/azure';
import Sidebar from '@/components/sidebar';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams() {
  return columns.flatMap(column => column.items.map(({ id }) => ({ id })));
}

async function readExample(id: string, directory: string, extension: string) {
  try {
    return await readFile(path.join(process.cwd(), 'public/azure/code', directory, id + extension), 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return '';
    throw error;
  }
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = columns.flatMap(column => column.items).find(item => item.id === id);
  if (!service) notFound();
  const [terraformCode, bicepCode, armCode] = await Promise.all([
    readExample(service.id, 'terraform', '.tf'),
    readExample(service.id, 'bicep', '.bicep'),
    readExample(service.id, 'arm', '.json'),
  ]);
  return <Sidebar activeElement={{ ...service, terraformCode, bicepCode, armCode }} />;
}
