import { useEffect, useRef, useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { infracodebaseUrl } from '@/config';
import { Check, CopyIcon } from 'lucide-react';

// Keep a dismissal across snippets and service navigation in this tab.
let referralDismissed = false;

export const CodeSnippet = ({
  codeString,
  language = 'hcl',
}: { codeString?: string; language?: string }) => {
  const [isCopied, setIsCopied] = useState(false);
  const [showReferral, setShowReferral] = useState(false);

  const resetTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleCopy = (_text: string, copied: boolean) => {
    if (!copied) return;
    setShowReferral(!referralDismissed);
    setIsCopied(true);
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setIsCopied(false), 2000);
  };

  if (!codeString) return <p className="my-3 text-sm text-muted-foreground">No example is available for this service in this language.</p>;

  return (
    <div>
      <div className="flex justify-end rounded-t-md bg-zinc-800 px-3 py-1 text-sm text-zinc-100">
        <CopyToClipboard text={codeString} options={{ format: "text/plain" }} onCopy={handleCopy}>
          <button
            type="button"
            aria-label="Copy code"
            className="inline-flex items-center gap-2 rounded px-2 py-1 hover:bg-zinc-700"
          >
            {isCopied ? <Check size={14} /> : <CopyIcon size={14} />}
            <span aria-live="polite">{isCopied ? 'Copied' : 'Copy code'}</span>
          </button>
        </CopyToClipboard>
      </div>
      {showReferral && (
        <aside aria-label="Infracodebase" className="flex items-start justify-between gap-3 border-x border-border bg-muted px-3 py-2 text-sm">
          <p>
            Check this code against your team’s rules with{' '}
            <a
              className="font-medium underline underline-offset-2"
              href={infracodebaseUrl('code_examples')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Infracodebase
            </a>.
          </p>
          <button
            type="button"
            className="text-muted-foreground underline"
            onClick={() => {
              referralDismissed = true;
              setShowReferral(false);
            }}
          >
            Dismiss
          </button>
        </aside>
      )}
      <SyntaxHighlighter language={language} style={oneDark} customStyle={{ fontSize: 14, marginTop: 0, borderTopLeftRadius: 0, borderTopRightRadius: 0 }}>
        {codeString}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeSnippet;
