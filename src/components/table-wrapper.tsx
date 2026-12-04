/* src/app/page.tsx */

'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Item, columns } from '../app/data/azure';
import PeriodicTable from '@/components/periodic-table';
import Topbar from '@/components/topbar';
import { Categories } from '../app/constants';
import useFullScreen from '@/custom-hooks/use-full-screen';
import Header from '@/components/header';
import { Icons } from '@/components/ui/icons';
import { infracodebaseUrl } from '@/config';
import { useRouter } from 'next/navigation';

export default function TableWrapper({ children }: { children: JSX.Element }) {
  const [activeElement, setActiveElement] = useState<Item | null>(null);
  const [open, setOpen] = useState(false);
  const [textSearch, setTextSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<Categories | null>(null);
  const { toggleFullScreen, isFullScreen } = useFullScreen();

  const navigate = useRouter();

  function openSearchResult() {
    const query = textSearch.trim().toLowerCase();
    if (!query) return;
    const matches = columns.flatMap(group => group.items).filter(item =>
      (!activeCategory || item.category === activeCategory) &&
      (item.name.toLowerCase().includes(query) || item.slug.toLowerCase().includes(query))
    );
    if (matches.length === 1) navigate.push(`/resource/${matches[0].id}`);
  }

  return (
    <main
      className={`relative flex-col min-h-screen items-center justify-center ${
        isFullScreen ? 'p-0' : 'p-8'
      }`}
    >
      <div className="static lg:relative top-0 left-0 w-full lg:flex flex-col items-center justify-center">
        {isFullScreen ? null : (
          <>
            <Header />
            <div className="flex flex-col gap-2 justify-center w-full md:items-center items-center mt-2 mb-8">
              {/* Wrapper div to house Azure icon, main title, and subtitle */}
              <div className="flex items-center justify-center">
                <Icons.Azure className="h-12 w-12 md:h-16 md:w-16 self-center mr-4" />
                <div className="flex flex-col">
                  <h1 className="md:text-4xl font-bold leading-tight tracking-tighter lg:leading-[1.1] text-2xl">
                    Azure Periodic Table
                  </h1>
                  <p className="mt-2 text-sm text-muted-foreground">
                    by Infracodebase
                  </p>
                  <a
                    className="mt-2 inline-flex w-fit items-center gap-1 text-sm font-medium text-sky-700 underline decoration-sky-400/60 underline-offset-4 hover:decoration-current dark:text-sky-300"
                    href={infracodebaseUrl('table')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Review infrastructure code with Infracodebase
                    <ArrowUpRight aria-hidden="true" size={14} className="shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </>
        )}

        <section
          className={
            isFullScreen
              ? 'flex flex-col justify-center items-center w-full'
              : 'border-border rounded-md w-full'
          }
        >
          {children}

          <Topbar
            activeCategory={activeCategory}
            isFullScreen={isFullScreen}
            open={open}
            setActiveCategory={setActiveCategory}
            setOpen={setOpen}
            openSearchResult={openSearchResult}
            setTextSearch={setTextSearch}
            toggleFullScreen={toggleFullScreen}
          />

          <PeriodicTable
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            textSearch={textSearch}
            setActiveElement={setActiveElement}
            setOpen={setOpen}
            zoomLevel={isFullScreen ? 2 : 0}
          />
        </section>
      </div>
    </main>
  );
}
