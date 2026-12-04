import { Download as DownloadIcon } from 'lucide-react';
import poster from '../../public/periodic-table.png';
import { Button } from './ui/button';

export function Download() {
  return (
    <Button asChild variant="secondary" className="mx-2 flex">
      <a href={poster.src} download="azure-periodic-table.png" aria-label="Download the full Azure periodic table as a PNG">
        <DownloadIcon className="mr-2 h-4 w-4" />Download
      </a>
    </Button>
  );
}
