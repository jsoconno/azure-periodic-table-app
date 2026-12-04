import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { infracodebaseUrl, siteConfig } from '@/config';
import { Icons } from './ui/icons';

const socialLinks = [
  { href: siteConfig.github, name: 'GitHub', Icon: Icons.GitHub },
  { href: siteConfig.linkedin, name: 'LinkedIn', Icon: Icons.Linkedin },
  { href: siteConfig.twitter, name: 'Twitter', Icon: Icons.Twitter },
];

export default function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <header className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur">
      <nav aria-label="Site navigation" className="mx-auto flex min-h-14 max-w-[1680px] items-center justify-between gap-1 px-2 sm:px-8 lg:px-12">
        <a href={infracodebaseUrl('table')} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold">
          <Image src="/infracodebase-light.svg" alt="" width={28} height={28} className="dark:hidden" />
          <Image src="/infracodebase-dark.png" alt="" width={28} height={28} className="hidden dark:block" />
          {siteConfig.title}
        </a>
        <div className="flex items-center">
          {socialLinks.map(({ href, name, Icon }) => <Button key={name} asChild variant="ghost" size="icon" className="h-11 w-11"><a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} className="nav-icon"><Icon className="h-4 w-4 fill-current" /></a></Button>)}
          <Button variant="ghost" size="icon" type="button" aria-label="Toggle color theme" title="Toggle color theme" className="nav-icon" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
            <Icons.Moon className="h-4 w-4 dark:hidden" /><Icons.Sun className="hidden h-4 w-4 dark:block" />
          </Button>
        </div>
      </nav>
    </header>
  );
}
