import type { CSSProperties } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { columns } from '@/app/data/azure';
import { categoryColors } from './category-selector';

export default function PeriodicTable({ matches, highlighted }: { matches: Set<string>; highlighted: string | null }) {
  return (
    <div className="overflow-x-auto pb-2" aria-label="Periodic table of Azure services">
      <div className="service-grid" style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}>
        {columns.map(({ items }) => (
          <div className="flex min-w-0 flex-col gap-1" key={items[0].id}>
            {items.map(item => {
              const content = <>
                <span className="flex items-center justify-between gap-0.5">
                  <span className="min-w-0 truncate font-mono text-sm font-semibold tracking-tight">{item.slug}</span>
                  <Image alt="" src={item.icon} width={13} height={13} className="shrink-0 object-contain" />
                </span>
                <span className="tile-name">{item.name}</span>
              </>;
              const style = { '--category': categoryColors[item.category] } as CSSProperties;
              return matches.has(item.id)
                ? <Link key={item.id} prefetch={false} scroll={false} href={`/resource/${item.id}`} aria-label={`${item.name}, ${item.slug}, ${item.category}`} title={`${item.name} · ${item.slug} · ${item.length} characters · ${item.category}`} style={style} className={`service-tile ${highlighted === item.id ? 'tile-highlight' : ''}`}>{content}</Link>
                : <div key={item.id} aria-hidden="true" className="service-tile tile-muted" style={style}>{content}</div>;
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
