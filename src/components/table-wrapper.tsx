'use client';

import { Button } from '@/components/ui/button';
import { ArrowUpRight, ChevronRight, Expand, Grid, List, Search, Shrink, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { columns } from '@/app/data/azure';
import { Categories } from '@/app/constants';
import { infracodebaseUrl } from '@/config';
import useFullScreen from '@/custom-hooks/use-full-screen';
import useMobile from '@/custom-hooks/use-mobile';
import { Input } from './ui/input';
import Header from './header';
import ServiceAssistant from './service-assistant';
import { CategoryDot, CategorySelector } from './category-selector';
import PeriodicTable from './periodic-table';
import { Share } from './share';
import { Download } from './download';
import { Icons } from './ui/icons';

const services = columns.flatMap(group => group.items).sort((a, b) => a.name.localeCompare(b.name));

export default function TableWrapper({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Categories | ''>('');
  const [preferredView, setPreferredView] = useState<'Table' | 'List' | null>(null);
  const search = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const returnPoint = useRef<{ href?: string; y: number; x: number } | null>(null);
  const gridViewport = () => document.querySelector<HTMLElement>('[aria-label="Periodic table of Azure services"]');
  function rememberPosition(href?: string) {
    returnPoint.current = { href, y: window.scrollY, x: gridViewport()?.scrollLeft ?? 0 };
  }
  useEffect(() => {
    const point = returnPoint.current;
    if (pathname !== '/' || !point) return;
    const target = point.href ? document.querySelector<HTMLElement>(`a[href="${CSS.escape(point.href)}"]`) : search.current;
    const viewport = gridViewport();
    if (viewport) viewport.scrollLeft = point.x;
    window.scrollTo(0, point.y);
    target?.focus({ preventScroll: true });
    returnPoint.current = null;
  }, [pathname]);
  const mobile = useMobile();
  const view = preferredView ?? (mobile ? 'List' : 'Table');
  const { toggleFullScreen, isFullScreen } = useFullScreen();
  if (pathname !== '/') return children;

  const term = query.trim().toLowerCase();
  const matches = services.filter(item => (!category || item.category === category) &&
    [item.name, item.id, item.slug, item.entity].some(value => value?.toLowerCase().includes(term)));
  const filtered = Boolean(term || category);
  function reset() {
    setQuery('');
    setCategory('');
    search.current?.focus();
  }

  return (
    <>
    {!isFullScreen && <Header />}
    <main className="mx-auto max-w-[1680px] px-4 pb-10 sm:px-8 lg:px-12">
      {!isFullScreen && <>
        <div className="flex flex-wrap items-end justify-between gap-4 py-6 sm:py-9">
          <div className="flex items-center gap-4">
            <Icons.Azure className="h-10 w-10 shrink-0 sm:h-14 sm:w-14" />
            <div>
              <h1 className="text-[clamp(1.7rem,4vw,3.55rem)] font-semibold leading-none tracking-[-0.055em]">Azure Periodic Table</h1>
              <p className="mt-0.5 text-sm text-muted-foreground">by Infracodebase</p>
            </div>
          </div>
          <a className="inline-flex items-center gap-1 text-sm font-medium underline decoration-border underline-offset-4 hover:decoration-current" href={infracodebaseUrl('table')} target="_blank" rel="noopener noreferrer">Start building with Infracodebase <ArrowUpRight size={15} /></a>
        </div>
      </>}
      <section aria-label="Service directory" onClickCapture={event => {
        if (event.target instanceof Element) {
          const link = event.target.closest<HTMLAnchorElement>('a[href^="/resource/"]');
          if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) rememberPosition(link.pathname);
        }
      }}>
        <div className="flex flex-wrap items-center gap-2 pb-4 pt-1">
          <div className="flex h-11 min-w-0 basis-[calc(100%-6.25rem)] items-center gap-2 rounded-lg border border-input bg-muted px-3 focus-within:ring-2 focus-within:ring-ring sm:basis-auto sm:min-w-[15rem] sm:max-w-md sm:flex-1">
            <Search className="pointer-events-none shrink-0" size={17} aria-hidden="true" />
            <label htmlFor="service-search" className="sr-only">Search Azure resources</label>
            <Input id="service-search" ref={search} type="search" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => {
              if (e.key === 'Enter' && matches.length === 1) {
                rememberPosition();
                router.push(`/resource/${matches[0].id}`);
              }
              if (e.key === 'Escape') setQuery('');
            }} className="h-full min-w-0 flex-1 border-0 bg-transparent px-0 text-base focus-visible:ring-0 focus-visible:ring-offset-0" placeholder="Search services" />
            <span role="status" aria-atomic="true" className="shrink-0 whitespace-nowrap text-xs tabular-nums text-muted-foreground">{matches.length} <span className="max-[374px]:sr-only">{matches.length === 1 ? 'service' : 'services'}</span></span>
            {filtered && <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" aria-label="Clear filters" title="Clear filters" onClick={reset}><X size={14} /></Button>}
          </div>
          <div className={view === 'Table' ? 'order-2 sm:order-none xl:hidden' : 'order-2 sm:order-none'}><CategorySelector value={category} onChange={setCategory} /></div>
          <div role="group" aria-label="Service view" className="order-2 ml-auto flex rounded-lg sm:order-none border bg-muted p-0.5">
            {(['Table', 'List'] as const).map(mode => {
              const Icon = mode === 'Table' ? Grid : List;
              return <Button variant="ghost" key={mode} type="button" aria-pressed={mode === view} onClick={() => setPreferredView(mode)} className="view-button"><Icon size={15} />{mode}</Button>;
            })}
          </div>
          <Button variant="outline" size="icon" type="button" onClick={toggleFullScreen} aria-label={isFullScreen ? 'Exit fullscreen' : 'Enter fullscreen'} className="hidden h-11 w-11 items-center justify-center rounded-lg border md:flex">{isFullScreen ? <Shrink size={16}/> : <Expand size={16}/>}</Button>
          <div className="order-1 flex items-center gap-1 sm:order-none"><Share /><Download /></div>
        </div>
        {!matches.length && view === 'List' && <div className="rounded-xl border bg-muted px-5 py-10 text-center"><h2 className="font-semibold">No matching services</h2><p className="mt-1 text-sm text-muted-foreground">Try another name, abbreviation, or category.</p></div>}
        {view === 'List' && matches.length > 0 && <ul aria-label="Matching services" className="service-list">
          {matches.map(item => <li key={item.id}><Link prefetch={false} href={`/resource/${item.id}`} className="service-row">
            <Image src={item.icon} alt="" width={24} height={24} className="h-6 w-6 object-contain" />
            <span className="min-w-0 flex-1"><span className="block font-medium capitalize">{item.name}</span><span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground"><CategoryDot category={item.category}/>{item.category}</span></span>
            <code className="rounded-md bg-secondary px-2 py-1 text-xs">{item.slug}</code><ChevronRight size={15} aria-hidden="true" />
          </Link></li>)}
        </ul>}
        {view === 'Table' && <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_10.5rem]">
          <PeriodicTable matches={new Set(matches.map(item => item.id))} />
          <fieldset className="hidden xl:block">
            <legend className="mb-2 px-2 font-mono text-xs text-muted-foreground">Categories</legend>
            {(['', ...Object.values(Categories)] as const).map(value => <Button variant="ghost" key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value === category ? '' : value)} className="category-option justify-start">
              {value ? <CategoryDot category={value} /> : <Grid size={12}/>}
              {value || 'All categories'}
            </Button>)}
          </fieldset>
        </div>}
      </section>
    </main>
    <ServiceAssistant choices={services} />
    </>
  );
}
