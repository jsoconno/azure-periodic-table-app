'use client';

import { useState } from 'react';
import { track } from '@vercel/analytics';
import { Plug } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { CodeBlockHeader } from './code-block-header';

const productionEndpoint = 'https://www.azureperiodictable.com/api/mcp';

function Snippet({ label, text }: { label: string; text: string }) {
  return <div className="min-w-0 rounded-lg border">
    <CodeBlockHeader language={label} text={text} />
    <code className="block break-all px-3 pb-3 text-xs">{text}</code>
  </div>;
}

export function ConnectAgent() {
  const [endpoint, setEndpoint] = useState(productionEndpoint);
  return <Dialog onOpenChange={open => { if (open) {
    setEndpoint(new URL('/api/mcp', window.location.origin).href);
    track('MCP setup opened');
  } }}>
    <DialogTrigger asChild><Button variant="secondary" className="h-11 gap-2 px-2.5 lg:px-3"><Plug size={16} /><span className="lg:hidden">MCP</span><span className="hidden lg:inline">Connect AI</span></Button></DialogTrigger>
    <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto sm:max-w-lg">
      <DialogHeader><DialogTitle>Connect your AI to the table</DialogTitle>
        <DialogDescription>Give your agent read-only access to the Azure catalog over HTTPS. No account or API key required.</DialogDescription>
      </DialogHeader>
      <Snippet label="Server URL" text={endpoint} />
      <p className="text-sm">In VS Code, run <strong>MCP: Add Server</strong> in the Command Palette, choose <strong>HTTP</strong>, and paste the URL. In other clients that support remote MCP, choose Streamable HTTP and use the same URL.</p>
      <Snippet label="Claude Code" text={'claude mcp add --transport http azure-table ' + endpoint} />
      <Snippet label="Codex CLI" text={'codex mcp add azure-table --url ' + endpoint} />
      <p className="text-sm"><strong>Try asking</strong> “Using the Azure Periodic Table, which private DNS zone should I use for Azure Files in Azure Government?”</p>
    </DialogContent>
  </Dialog>;
}
