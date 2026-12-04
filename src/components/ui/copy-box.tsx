// src/components/ui/copy-box.tsx

'use client';

import { Button } from '@/components/ui/button';
import * as React from 'react';
import { Check, CopyIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export interface CopyBoxProps {
  text: string;
  className?: string;
}

const CopyBox: React.FC<CopyBoxProps> = ({ text, className }) => {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  React.useEffect(() => {
    if (!copied && !failed) return;
    const timer = setTimeout(() => { setCopied(false); setFailed(false); }, 2000);
    return () => clearTimeout(timer);
  }, [copied, failed]);

  return (
    <Button variant="outline" type="button" aria-label={`Copy ${text}`} className={cn('inline-flex h-auto max-w-full items-center gap-2 rounded-md border bg-background px-2 py-1 text-left font-mono text-xs', className)}
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setCopied(true); }
        catch { setFailed(true); }
      }}>
      <span className="break-all">{text}</span>
      {copied ? <Check size={14} /> : <CopyIcon size={14} className="shrink-0" />}
      <span role="status" className={failed ? '' : 'sr-only'}>{failed ? 'Copy failed' : copied ? 'Copied' : ''}</span>
    </Button>
  );
};

CopyBox.displayName = 'CopyBox';

export { CopyBox };
