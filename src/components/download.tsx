import { Download as DownloadIcon } from 'lucide-react';
import poster from '../../public/periodic-table.png';
import { Button } from './ui/button';

export function Download() {
  return (
    <Button asChild variant="secondary" className="h-11 w-11 p-0 lg:w-auto lg:gap-2 lg:px-3">
      <a href={poster.src} download="azure-periodic-table.png" aria-label="Download the full Azure periodic table as a PNG">
        <DownloadIcon className="h-4 w-4" /><span className="sr-only lg:not-sr-only">Download</span>
      </a>
    </Button>
  );
}
