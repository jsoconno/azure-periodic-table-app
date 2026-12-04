import type { CSSProperties } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { columns } from '@/app/data/azure';
import { categoryColors } from './category-selector';

export default function PeriodicTable({ matches }: { matches: Set<string> }) {
  return (
    <div className="overflow-x-auto pb-2" aria-label="Periodic table of Azure services">
      <div className="service-grid" style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}>
        {columns.flatMap(({ items }, column) => items.map((item, row) => {
          const content = <>
            <span className="font-mono text-sm font-semibold tracking-tight [overflow-wrap:anywhere]">{item.slug}</span>
            <span className="tile-name">{item.name}</span>
            <Image alt="" src={item.icon} width={13} height={13} className="mt-auto shrink-0 self-end object-contain" />
          </>;
          const style = { gridColumn: column + 1, gridRow: row + 1, '--category': categoryColors[item.category] } as CSSProperties;
          return matches.has(item.id)
            ? <Link key={item.id} prefetch={false} scroll={false} href={`/resource/${item.id}`} aria-label={`${item.name}, ${item.slug}, ${item.category}`} title={`${item.name} · ${item.slug} · ${item.length} characters · ${item.category}`} style={style} className="service-tile">{content}</Link>
            : <div key={item.id} aria-hidden="true" className="service-tile tile-muted" style={style}>{content}</div>;
        }))}
      </div>
    </div>
  );
}
