import { useEffect, useRef, useState } from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { Check, Copy } from 'lucide-react';
import { Button } from './ui/button';

export function CodeBlockHeader({ language, text, copyLabel = 'Copy code', darkSurface = false }: {
  language: string;
  text: string;
  copyLabel?: string;
  darkSurface?: boolean;
}) {
  const [feedback, setFeedback] = useState('Copy');
  const reset = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(reset.current), []);

  function handleCopy(_: string, copied: boolean) {
    setFeedback(copied ? 'Copied' : 'Copy failed');
    clearTimeout(reset.current);
    reset.current = setTimeout(() => setFeedback('Copy'), 2000);
  }

  return (
    <div className={`flex items-center justify-between gap-2 px-3 pt-1.5 ${darkSurface ? 'text-zinc-300' : 'text-muted-foreground'}`}>
      <span className="truncate font-mono text-xs">{language}</span>
      <CopyToClipboard text={text} options={{ format: 'text/plain' }} onCopy={handleCopy}>
        <Button type="button" variant="ghost" size="sm" aria-label={feedback === 'Copy' ? copyLabel : feedback}
          className={`h-8 shrink-0 gap-1.5 px-2 text-xs ${darkSurface ? 'hover:bg-white/10 hover:text-white' : 'hover:text-foreground'}`}>
          {feedback === 'Copied' ? <Check size={14} /> : <Copy size={14} />}
          <span aria-live="polite">{feedback}</span>
        </Button>
      </CopyToClipboard>
    </div>
  );
}
