import React, { useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ReactMarkdown, { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Icons } from '@/components/ui/icons';
import Image from 'next/image';
import { ReactMarkdownProps } from 'react-markdown/lib/complex-types';
import { CodeComponent, LiProps } from 'react-markdown/lib/ast-to-react';
import { AnchorHTMLAttributes } from 'react';
import { URLBox } from './ui/url-box';

export function useServiceChat(serviceId: string) {
  const [userInput, setUserInput] = useState<string>('');
  const [botResponse, setBotResponse] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState('');
  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => pending.current?.abort(), []);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestionsVisible, setSuggestionsVisible] = useState(true);

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleChatSubmit();
    }
  };

  const handleChatSubmit = async () => {
    if (!serviceId || !userInput.trim() || pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setErrorMessage('');
    setIsLoading(true);
    setBotResponse('');
    setSuggestionsVisible(false); // Hide suggestions after submitting

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({ serviceId, question: userInput.trim() }),
      });

      if (!response.ok || !response.body) {
        const detail = await response.json().catch(() => null);
        throw new Error(detail?.error || 'Chat is currently unavailable.');
      }

      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = '';
      let complete = false;
      while (!complete) {
        const { value, done } = await reader.read();
        if (done) throw new Error('The reply was interrupted. Please try again.');
        buffer += value;
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';
        for (const raw of lines) {
          const line = raw.trim();
          if (line === 'data: [DONE]') {
            complete = true;
            break;
          }
          if (line.startsWith('data: ')) {
            const content = JSON.parse(line.slice(6)).choices?.[0]?.delta?.content;
            if (typeof content === 'string') setBotResponse(previous => previous + content);
          }
        }
      }
      if (!controller.signal.aborted) setUserInput('');
    } catch (error) {
      if (!controller.signal.aborted) setErrorMessage(error instanceof Error ? error.message : 'Chat failed.');
    } finally {
      if (pending.current === controller) {
        pending.current = null;
        setIsLoading(false);
      }
    }
  };

  function reset() {
    pending.current?.abort();
    pending.current = null;
    setUserInput('');
    setBotResponse('');
    setErrorMessage('');
    setSuggestionsVisible(true);
    setIsLoading(false);
  }

  return { userInput, setUserInput, botResponse, errorMessage, isLoading, suggestionsVisible, setSuggestionsVisible, handleKeyPress, handleChatSubmit, reset };
}

const ChatCode: CodeComponent = ({ inline, className, children }) => {
  const [feedback, setFeedback] = useState<'Copy' | 'Copied' | 'Copy failed'>('Copy');
  const reset = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(reset.current), []);

  if (inline) return <code className="rounded bg-muted px-1">{children}</code>;

  const language = /(?:^|\s)language-([^\s]+)/.exec(className ?? '')?.[1] ?? 'Code';
  async function copy() {
    try {
      await navigator.clipboard.writeText(String(children));
      setFeedback('Copied');
    } catch {
      setFeedback('Copy failed');
    }
    clearTimeout(reset.current);
    reset.current = setTimeout(() => setFeedback('Copy'), 2000);
  }

  return (
    <div className="my-3 min-w-0 overflow-hidden rounded-lg border bg-muted">
      <div className="flex items-center justify-between gap-2 px-3 pt-1.5">
        <span className="truncate font-mono text-xs text-muted-foreground">{language}</span>
        <Button type="button" variant="ghost" size="sm" onClick={copy}
          aria-label={feedback === 'Copy' ? 'Copy code' : feedback}
          className="h-8 shrink-0 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground">
          {feedback === 'Copied' ? <Icons.Check size={14} /> : <Icons.Copy size={14} />}
          <span aria-live="polite">{feedback}</span>
        </Button>
      </div>
      <pre className="m-0 overflow-x-auto bg-transparent px-3 pb-3 pt-1 font-mono text-sm leading-relaxed">
        <code className={className}>{children}</code>
      </pre>
    </div>
  );
};

// Custom Link Component
const CustomLink: React.FC<
  AnchorHTMLAttributes<HTMLAnchorElement> & ReactMarkdownProps
> = ({ href, children, ...props }) => (
  <URLBox href={href || '#'} text={String(children)} />
);

// Custom List Item Component
const CustomListItem: React.FC<LiProps> = ({ children, ...props }) => (
  <li className="list-disc list-outside ml-5" {...props}>
    <span>{children}</span>
  </li>
);

// Components Object
const components: Components = {
  ul: ({ children, ...props }) => (
    <ul className="list-disc list-inside ml-5" {...props}>
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol className="list-decimal list-inside ml-5" {...props}>
      {children}
    </ol>
  ),
  li: CustomListItem,
  a: CustomLink,
  pre: ({ children }) => <>{children}</>,
  code: ChatCode,
};

export function ChatBox({ chat }: { chat: ReturnType<typeof useServiceChat> }) {
  const { userInput, setUserInput, botResponse, errorMessage, isLoading, suggestionsVisible, setSuggestionsVisible, handleKeyPress, handleChatSubmit } = chat;
  const transcript = useRef<HTMLDivElement>(null);
  const followReply = useRef(true);
  useEffect(() => {
    if (!botResponse) followReply.current = true;
    if (followReply.current && transcript.current) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [botResponse]);
  const questionSuggestions = [
    'What are the key features of this service?',
    'What are some common CLI commands to work with this service?',
    'Can you show me how to deploy this with Terraform?',
    'What is the pricing model of this service?',
  ];

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div ref={transcript} className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain" onScroll={event => {
        const el = event.currentTarget;
        followReply.current = el.scrollHeight - el.scrollTop - el.clientHeight < 28;
      }}>
        {errorMessage && <p role="alert" className="text-sm">{errorMessage}</p>}
        {suggestionsVisible && (
          <div className="space-y-2">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Suggested questions:
            </p>
            <div className="flex flex-col gap-2">
              {questionSuggestions.map((question, index) => (
                <Button variant="ghost"
                  key={index}
                  className="h-auto w-fit whitespace-normal px-1 text-left py-1 text-sm underline decoration-border underline-offset-4 hover:decoration-current"
                  onClick={() => {
                    setUserInput(question);
                    setSuggestionsVisible(false); // Hide suggestions after selection
                  }}
                >
                  {question}
                </Button>
              ))}
            </div>
          </div>
        )}

        {botResponse && (
          <div className="prose dark:prose-invert mt-6 space-y-6 w-full">
                <ReactMarkdown
                  skipHtml
                  disallowedElements={['img', 'input']}
                  remarkPlugins={[remarkGfm]}
                  components={components}
                >
                  {botResponse}
                </ReactMarkdown>
          </div>
        )}
      </div>
      <div className="relative flex shrink-0 gap-2">
        <div role="status" className="pointer-events-none absolute bottom-full left-3">
          {isLoading && !botResponse && !errorMessage && (
            <span className="flex items-center gap-1.5 overflow-hidden text-xs font-medium text-muted-foreground">
              <span aria-hidden="true" className="translate-y-1 motion-safe:animate-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300">
                <Image src="/infracodebase-light.svg" alt="" width={22} height={22} className="dark:hidden" />
                <Image src="/infracodebase-dark.png" alt="" width={22} height={22} className="hidden dark:block" />
              </span>
              Thinking…
            </span>
          )}
        </div>
        <Input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          maxLength={1200}
          aria-label="Ask about this Azure service"
          onKeyDown={handleKeyPress}
          placeholder="Ask about this service…"
          disabled={isLoading}
        />
        <Button
          variant="secondary"
          aria-label="Send question"
          onClick={handleChatSubmit}
          disabled={isLoading}
        >
          <Icons.Send className="w-4 h-4" />
        </Button>
      </div>

    </div>
  );
};
