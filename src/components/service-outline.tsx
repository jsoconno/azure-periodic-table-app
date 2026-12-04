'use client';

import { useEffect, useState } from 'react';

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
    <label className="flex items-center justify-between gap-3 text-xs font-medium md:block">On this page
      <select aria-label="Jump to section" value={active} onChange={e => { window.location.hash = e.target.value; }} className="rounded border bg-background px-2 py-2 text-sm md:hidden">
        {sections.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </select>
    </label>
    <div className="mt-3 hidden border-l md:block">{sections.map(([id, label]) =>
      <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} className={'outline-link ' + (id.startsWith('code-') ? 'pl-7 text-xs' : 'pl-4 text-sm')}>{label}</a>
    )}</div>
  </nav>;
}
