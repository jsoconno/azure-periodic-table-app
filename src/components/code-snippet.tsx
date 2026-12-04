import { Button } from '@/components/ui/button';
import { useEffect, useRef, useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { Check, CopyIcon } from 'lucide-react';

export const CodeSnippet = ({
  codeString,
  language = 'hcl',
}: { codeString?: string; language?: string }) => {
  const [isCopied, setIsCopied] = useState(false);

  const resetTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleCopy = (_text: string, copied: boolean) => {
    if (!copied) return;
    setIsCopied(true);
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setIsCopied(false), 2000);
  };

  if (!codeString) return <p className="my-3 text-sm text-muted-foreground">No example is available for this service in this language.</p>;

  return (
    <div className="overflow-hidden rounded-lg bg-[#282c34]">
      <div className="flex justify-end px-3 pt-2 text-xs text-zinc-300">
        <CopyToClipboard text={codeString} options={{ format: "text/plain" }} onCopy={handleCopy}>
          <Button variant="ghost"
            type="button"
            aria-label="Copy code"
            className="h-8 gap-2 px-2 text-xs hover:bg-white/10 hover:text-white"
          >
            {isCopied ? <Check size={14} /> : <CopyIcon size={14} />}
            <span aria-live="polite">{isCopied ? 'Copied' : 'Copy code'}</span>
          </Button>
        </CopyToClipboard>
      </div>
      <SyntaxHighlighter language={language} style={oneDark} customStyle={{ fontSize: 13, lineHeight: 1.65, margin: 0, padding: "0.5rem 1rem 1rem", maxHeight: "24rem", background: "transparent" }}>
        {codeString}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeSnippet;
