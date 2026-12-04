import { useEffect, useRef, type CSSProperties, type MutableRefObject } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { columns } from '@/app/data/azure';
import { Categories } from '@/app/constants';
import { CategoryDot, categoryColors } from './category-selector';

const services = columns.flatMap(column => column.items);
const bands = [
  [[Categories.GENERAL, 1], [Categories.NETWORKING, 5], [Categories.COMPUTEANDWEB, 3],
    [Categories.CONTAINERS, 1], [Categories.DATABASES, 2], [Categories.STORAGE, 1]],
  [[Categories.AIANDML, 2], [Categories.ANALYTICSANDIOT, 4], [Categories.VIRTUALDESKTOP, 1],
    [Categories.DEVTOOLS, 1], [Categories.INTEGRATION, 1], [Categories.MIGRATION, 1],
    [Categories.SECURITY, 1], [Categories.MANAGEMENT, 2]],
] as const;
const families = bands.map(band => band.map(([category, width]) => ({
  category, width, items: services.filter(item => item.category === category),
})));

type TableProps = {
  matches: Set<string>;
  filterKey: string;
  restoringPosition: boolean;
  beforeFiltering: MutableRefObject<{ left: number; top: number }>;
};

export default function PeriodicTable({ matches, filterKey, restoringPosition, beforeFiltering }: TableProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const previousFilter = useRef(restoringPosition ? filterKey : '');

  useEffect(() => {
    const el = viewport.current;
    if (!el || previousFilter.current === filterKey) return;
    if (!previousFilter.current) beforeFiltering.current = { left: el.scrollLeft, top: el.scrollTop };
    previousFilter.current = filterKey;

    const timer = window.setTimeout(() => {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      if (!filterKey) {
        el.scrollTo({ ...beforeFiltering.current, behavior });
        return;
      }
      const targets = Array.from(el.querySelectorAll<HTMLElement>('a.service-tile'));
      if (!targets.length) return;
      const frame = el.getBoundingClientRect();
      const bounds = targets.map(tile => tile.getBoundingClientRect());
      if (bounds.some(rect => rect.left >= frame.left && rect.right <= frame.left + el.clientWidth &&
        rect.top >= frame.top && rect.bottom <= frame.top + el.clientHeight)) return;
      const points = bounds.map(rect => {
        return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      });
      const center = points.reduce((sum, p) => ({ x: sum.x + p.x / points.length, y: sum.y + p.y / points.length }), { x: 0, y: 0 });
      // Keep at least one match in view when the average falls in an empty area.
      const distance = (p: typeof center) => Math.hypot((p.x - center.x) / el.clientWidth, (p.y - center.y) / el.clientHeight);
      const nearest = points.reduce((a, b) => distance(a) <= distance(b) ? a : b);
      const target = Math.abs(nearest.x - center.x) < el.clientWidth / 2 - 48 && Math.abs(nearest.y - center.y) < el.clientHeight / 2 - 48 ? center : nearest;
      el.scrollTo({ left: el.scrollLeft + target.x - frame.left - el.clientWidth / 2,
        top: el.scrollTop + target.y - frame.top - el.clientHeight / 2, behavior });
    }, filterKey ? 180 : 0);
    return () => window.clearTimeout(timer);
  }, [filterKey, beforeFiltering]);

  return (
    <div ref={viewport} tabIndex={0} role="region" className="table-viewport rounded-lg focus-visible:outline-ring" aria-label="Periodic table of Azure services">
      <div className="service-grid">
        {families.map(band => <div key={band[0].category} className="flex items-start gap-3">
          {band.map(({ category, width, items }) => <section key={category} aria-label={category}>
            <h2 className="mb-2 flex items-center gap-1.5 whitespace-nowrap text-xs font-medium"><CategoryDot category={category} />{category}</h2>
            <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${width}, var(--tile-size))` }}>
              {items.map(item => {
                const content = <>
                  <span className="flex items-start justify-between gap-1">
                    <span className="min-w-0 font-mono text-[15px] leading-4 font-semibold tracking-tight [overflow-wrap:anywhere]">{item.slug}</span>
                    <Image alt="" src={item.icon} width={16} height={16} className="shrink-0 object-contain" />
                  </span>
                  <span className="tile-name">{item.name}</span>
                </>;
                const style = { '--category': categoryColors[item.category] } as CSSProperties;
                return matches.has(item.id)
                  ? <Link key={item.id} prefetch={false} href={`/resource/${item.id}`} aria-label={`${item.name}, ${item.slug}, ${item.category}`} title={`${item.name} · ${item.slug} · ${item.category}`} style={style} className="service-tile">{content}</Link>
                  : <div key={item.id} aria-hidden="true" className="service-tile tile-muted" style={style}>{content}</div>;
              })}
            </div>
          </section>)}
        </div>)}
      </div>
    </div>
  );
}
