'use client';

import { useEffect, useState } from 'react';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export default function ServiceOutline({ sections }: { sections: string[][] }) {
  const [active, setActive] = useState('overview');
  useEffect(() => {
    const headings = sections.map(([id]) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    let frame = 0;
    function update() {
      frame = 0;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? headings.at(-1) : headings.filter(el => el.getBoundingClientRect().top <= parseFloat(getComputedStyle(el).scrollMarginTop) + 32).at(-1);
      setActive(current?.id ?? 'overview');
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, [sections]);
  return <nav aria-label="On this page" className="service-outline">
    <div className="flex items-center justify-between gap-3 text-xs font-medium md:block">On this page
      <Select value={active} onValueChange={id => { window.location.hash = id; }}>
        <SelectTrigger aria-label="Jump to section" className="w-auto gap-2 md:hidden"><SelectValue /></SelectTrigger>
        <SelectContent>
          {sections.map(([id, label]) => <SelectItem key={id} value={id}>{label}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
    <div className="mt-3 hidden border-l md:block">{sections.map(([id, label]) =>
      <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} className={'outline-link ' + (id.startsWith('code-') ? 'pl-7 text-xs' : 'pl-4 text-sm')}>{label}</a>
    )}</div>
  </nav>;
}
