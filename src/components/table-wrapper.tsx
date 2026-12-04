'use client';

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
import Header from './header';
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
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const search = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const lastTrigger = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (pathname === '/' && lastTrigger.current?.isConnected) {
      lastTrigger.current.focus({ preventScroll: true });
      lastTrigger.current = null;
    }
  }, [pathname]);
  const mobile = useMobile();
  const view = preferredView ?? (mobile ? 'List' : 'Table');
  const { toggleFullScreen, isFullScreen } = useFullScreen();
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
    <main className="mx-auto max-w-[1680px] px-4 pb-10 sm:px-8 lg:px-12">
      {children}
      {!isFullScreen && <>
        <div className="border-b py-3"><Header /></div>
        <div className="flex flex-wrap items-end justify-between gap-4 py-6 sm:py-9">
          <div className="flex items-center gap-4">
            <Icons.Azure className="h-10 w-10 shrink-0 sm:h-14 sm:w-14" />
            <div>
              <h1 className="text-[clamp(1.7rem,4vw,3.55rem)] font-semibold leading-none tracking-[-0.055em]">Azure Periodic Table</h1>
              <p className="mt-2 text-sm text-muted-foreground">by Infracodebase</p>
            </div>
          </div>
          <a className="inline-flex items-center gap-1 text-sm font-medium underline decoration-border underline-offset-4 hover:decoration-current" href={infracodebaseUrl('table')} target="_blank" rel="noopener noreferrer">Review infrastructure code with Infracodebase <ArrowUpRight size={15} /></a>
        </div>
      </>}
      <section aria-label="Service directory" onClickCapture={event => {
        if (event.target instanceof Element) {
          const link = event.target.closest<HTMLAnchorElement>('a[href^="/resource/"]');
          if (link) lastTrigger.current = link;
        }
      }}>
        <div className="flex flex-wrap items-center gap-2 border-y py-3">
          <label className="flex h-11 w-full items-center gap-2 rounded-lg border bg-muted px-3 sm:w-auto sm:min-w-[220px] sm:flex-1">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Search Azure resources</span>
            <input ref={search} type="search" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => {
              if (e.key === 'Enter' && matches.length === 1) {
                lastTrigger.current = search.current;
                router.push(`/resource/${matches[0].id}`, { scroll: false });
              }
              if (e.key === 'Escape') setQuery('');
            }} className="h-full min-w-0 flex-1 bg-transparent text-base" placeholder="Search Azure resources..." />
          </label>
          <div className={view === 'Table' && matches.length ? 'xl:hidden' : ''}><CategorySelector value={category} onChange={setCategory} /></div>
          <div role="group" aria-label="Service view" className="ml-auto flex rounded-lg border bg-muted p-0.5">
            {(['Table', 'List'] as const).map(mode => {
              const Icon = mode === 'Table' ? Grid : List;
              return <button key={mode} type="button" aria-pressed={mode === view} onClick={() => setPreferredView(mode)} className="view-button"><Icon size={15} />{mode}</button>;
            })}
          </div>
          <button type="button" onClick={toggleFullScreen} aria-label={isFullScreen ? 'Exit fullscreen' : 'Enter fullscreen'} className="hidden h-11 w-11 items-center justify-center rounded-lg border md:flex">{isFullScreen ? <Shrink size={16}/> : <Expand size={16}/>}</button>
        </div>
        <div className="flex flex-wrap items-center gap-3 py-3">
          <p role="status" className="font-mono text-xs text-muted-foreground">{matches.length} {matches.length === 1 ? 'service' : 'services'}{category && ` · ${category}`}</p>
          {filtered && <button className="inline-flex min-h-11 items-center gap-1 text-sm underline" onClick={reset}><X size={14} />Clear filters</button>}
          <div className="ml-auto hidden items-center gap-1 sm:flex"><Share /><Download /></div>
        </div>
        {!matches.length ? <div className="rounded-xl border bg-muted px-5 py-10 text-center"><h2 className="font-semibold">No matching services</h2><p className="mt-1 text-sm text-muted-foreground">Try another name, abbreviation, or category.</p></div> : <>
          {(view === 'List' || filtered) && <ul aria-label="Matching services" className={`service-list ${view === 'Table' ? 'mb-4 max-h-64 overflow-y-auto' : ''}`}>
            {matches.map(item => <li key={item.id}><Link prefetch={false} scroll={false} href={`/resource/${item.id}`} onFocus={() => setHighlighted(item.id)} onBlur={() => setHighlighted(null)} onMouseEnter={() => setHighlighted(item.id)} onMouseLeave={() => setHighlighted(null)} className="service-row">
              <Image src={item.icon} alt="" width={24} height={24} className="h-6 w-6 object-contain" />
              <span className="min-w-0 flex-1"><span className="block font-medium capitalize">{item.name}</span><span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground"><CategoryDot category={item.category}/>{item.category}</span></span>
              <code className="rounded-md bg-secondary px-2 py-1 text-xs">{item.slug}</code><ChevronRight size={15} aria-hidden="true" />
            </Link></li>)}
          </ul>}
          {view === 'Table' && <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_10.5rem]">
            <PeriodicTable matches={new Set(matches.map(item => item.id))} highlighted={highlighted} />
            <fieldset className="hidden xl:block">
              <legend className="mb-2 px-2 font-mono text-xs text-muted-foreground">Categories</legend>
              {(['', ...Object.values(Categories)] as const).map(value => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value === category ? '' : value)} className="category-option">
                {value ? <CategoryDot category={value} /> : <Grid size={12}/>}
                {value || 'All categories'}
              </button>)}
            </fieldset>
          </div>}
        </>}
      </section>
    </main>
  );
}
