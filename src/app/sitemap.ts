import type { MetadataRoute } from 'next';
import { columns } from './data/azure';
import { siteConfig } from '@/config';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url },
    ...columns.flatMap(column => column.items.map(({ id }) => ({ url: new URL('resource/' + id, siteConfig.url).href }))),
  ];
}
