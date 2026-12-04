import { readFile } from 'node:fs/promises';
import path from 'node:path';

const extensions = { terraform: '.tf', bicep: '.bicep', arm: '.json' } as const;

export async function readExample(id: string, format: keyof typeof extensions) {
  try {
    return await readFile(path.join(process.cwd(), 'public/azure/code', format, id + extensions[format]), 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return '';
    throw error;
  }
}
