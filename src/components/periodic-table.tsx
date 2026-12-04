import { useEffect, useRef, type CSSProperties, type MutableRefObject } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { columns, type Item } from '@/app/data/azure';
import { Categories } from '@/app/constants';
import { Button } from './ui/button';
import { CategoryDot, categoryColors } from './category-selector';

const columnCount = 12;
const services = columns.flatMap(column => column.items);
const lowerBands = [Categories.AIANDML, Categories.ANALYTICSANDIOT];
const mainServices = services.filter(service => !lowerBands.includes(service.category));
type Cell = { item: Item; column: number; row: number };

function arrangeTable() {
  const available: { column: number; row: number }[] = [];
  let row = 1;
  while (available.length < mainServices.length) {
    for (let column = 1; column <= columnCount; column++) {
      if (row === 1 && column !== 1 && column !== columnCount) continue;
      if ((row === 2 || row === 3) && column > 2 && column < columnCount - 4) continue;
      available.push({ column, row });
    }
    row++;
  }
  available.length = mainServices.length;
  available.sort((a, b) => a.column - b.column || a.row - b.row);
  const cells: Cell[] = mainServices.map((item, index) => ({ item, ...available[index] }));

  // Leave one empty track before the two indented service families.
  const spacer = row++;
  for (const category of lowerBands) {
    const family = services.filter(item => item.category === category);
    const width = columnCount - 2;
    family.forEach((item, index) => cells.push({
      item, column: 3 + index % width, row: row + Math.floor(index / width),
    }));
    row += Math.ceil(family.length / width);
  }
  return { cells, spacer };
}

const { cells, spacer } = arrangeTable();

type TableProps = {
  matches: Set<string>;
  category: Categories | '';
  onCategoryChange: (value: Categories | '') => void;
  filterKey: string;
  restoringPosition: boolean;
  beforeFiltering: MutableRefObject<{ left: number; top: number }>;
};

export default function PeriodicTable({ matches, filterKey, restoringPosition, beforeFiltering, category, onCategoryChange }: TableProps) {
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
      const points = targets.map(tile => {
        const rect = tile.getBoundingClientRect();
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
      <div className="service-grid" style={{ gridTemplateColumns: `repeat(${columnCount}, var(--tile-size))`, gridTemplateRows: `repeat(${spacer - 1}, var(--tile-size)) 1rem` }}>
        <fieldset className="col-start-3 col-end-8 row-start-1 row-end-4 mx-3 self-center">
          <legend className="mb-1 px-2 text-xs text-muted-foreground">Filter by category</legend>
          <div className="grid grid-cols-3">
            {Object.values(Categories).map(value => <Button key={value} type="button" variant="ghost"
              aria-pressed={category === value} onClick={() => onCategoryChange(category === value ? '' : value)}
              className="h-8 justify-start gap-2 px-2 text-xs aria-pressed:bg-secondary">
              <CategoryDot category={value} />{value}
            </Button>)}
          </div>
        </fieldset>
        {cells.map(({ item, column, row }) => {
          const content = <>
            <span className="flex items-start justify-between gap-1">
              <span className="min-w-0 font-mono text-sm font-semibold tracking-tight [overflow-wrap:anywhere]">{item.slug}</span>
              <Image alt="" src={item.icon} width={16} height={16} className="shrink-0 object-contain" />
            </span>
            <span className="tile-name">{item.name}</span>
          </>;
          const style = { gridColumn: column, gridRow: row, '--category': categoryColors[item.category] } as CSSProperties;
          return matches.has(item.id)
            ? <Link key={item.id} prefetch={false} href={`/resource/${item.id}`} aria-label={`${item.name}, ${item.slug}, ${item.category}`} title={`${item.name} · ${item.slug} · ${item.category}`} style={style} className="service-tile">{content}</Link>
            : <div key={item.id} aria-hidden="true" className="service-tile tile-muted" style={style}>{content}</div>;
        })}
      </div>
    </div>
  );
}
