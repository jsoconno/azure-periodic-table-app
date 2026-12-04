import type { Metadata } from 'next';

export function catalogMetadata(title: string, description: string, path: string): Metadata {
  const image = { url: '/azure-periodic-table-preview.png', width: 1200, height: 630, alt: 'Azure Periodic Table resource directory' };
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: 'Azure Periodic Table', title, description, url: path, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
