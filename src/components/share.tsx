import { Check, CopyIcon, Share as ShareIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Icons } from './ui/icons';
import { siteConfig, socialConfig } from '@/config';
import { useEffect, useState } from 'react';

export function Share() {
  const [copied, setCopied] = useState(false);

  // after 2 seconds have copied be false if active
  useEffect(() => {
    if (copied) {
      setTimeout(() => setCopied(false), 2000);
    }
  }, [copied]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary" className="h-11 w-11 p-0 lg:w-auto lg:gap-2 lg:px-3">
          <ShareIcon className="w-4 h-4" />
          <span className="sr-only lg:not-sr-only">Share</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(32.5rem,calc(100vw-2rem))]">
        <div className="flex flex-col space-y-2 text-center sm:text-left">
          <h3 className="text-lg font-semibold">
            Copy the link or share to Twitter or LinkedIn below
          </h3>
        </div>
        <div className="flex items-center space-x-2 pt-4">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="link" className="sr-only">
              Link
            </Label>
            <Input
              id="link"
              defaultValue={siteConfig.url}
              readOnly
              autoFocus={false}
              className="h-9"
            />
          </div>
          <Button aria-label="Copy share link"
            onClick={() => {
              navigator.clipboard.writeText(siteConfig.url);
              setCopied(true);
            }}
            size="sm"
            variant="secondary"
            className="px-3"
          >
            {copied ? <Check width={16} /> : <CopyIcon width={16} />}
          </Button>
        </div>
        <div className="flex flex-col justify-center items-start">
          <div className="flex justify-center items-center my-4">
            <Button asChild variant="outline" className="mx-2">
              <a target="_blank" rel="noopener noreferrer" href={socialConfig.twitter + socialConfig.tweet}>
                <Icons.Twitter className="mr-2 h-4 w-4 fill-current" />Twitter
              </a>
            </Button>
            <Button asChild variant="outline" className="mx-2">
              <a target="_blank" rel="noopener noreferrer" href={socialConfig.linkedin}>
                <Icons.Linkedin className="mr-2 h-4 w-4 fill-current" />LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
