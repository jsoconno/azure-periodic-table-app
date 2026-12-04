'use client';

import { useState } from 'react';
import { track } from '@vercel/analytics';
import { Icons } from './ui/icons';
import { ActionTooltip } from './ui/action-tooltip';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { CodeBlockHeader } from './code-block-header';

const productionEndpoint = 'https://www.azureperiodictable.com/api/mcp';

function Snippet({ label, text }: { label: string; text: string }) {
  return <div className="min-w-0 rounded-lg border">
    <CodeBlockHeader language={label} text={text} />
    <code className="block break-all px-3 pb-3 text-xs">{text}</code>
  </div>;
}

export function ConnectAgent({ iconOnly = false }: { iconOnly?: boolean }) {
  const [endpoint, setEndpoint] = useState(productionEndpoint);
  const label = 'Connect to the MCP server';
  const trigger = <DialogTrigger asChild>
    <Button variant="outline" aria-label={iconOnly ? label : undefined} className={iconOnly ? 'h-11 w-11 p-0' : 'h-11 gap-2'}>
      <Icons.Mcp className="h-5 w-5 shrink-0" aria-hidden="true" />{!iconOnly && label}
    </Button>
  </DialogTrigger>;
  return <Dialog onOpenChange={open => { if (open) {
    setEndpoint(new URL('/api/mcp', window.location.origin).href);
    track('MCP setup opened');
  } }}>
    {iconOnly ? <ActionTooltip label={label}>{trigger}</ActionTooltip> : trigger}
    <DialogContent className="grid-cols-[minmax(0,1fr)] max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto sm:max-w-lg">
      <DialogHeader><DialogTitle>Connect to the Azure Periodic Table MCP server</DialogTitle>
        <DialogDescription>Give your agent read-only access to the Azure catalog over HTTPS. No account or API key required.</DialogDescription>
      </DialogHeader>
      <Tabs defaultValue="Codex">
        <TabsList aria-label="Choose your coding agent"><TabsTrigger value="Codex">Codex</TabsTrigger><TabsTrigger value="Claude Code">Claude Code</TabsTrigger></TabsList>
        {(['Codex', 'Claude Code'] as const).map(agent => {
          const cli = agent === 'Codex' ? 'codex' : 'claude';
          const command = agent === 'Codex' ? 'codex mcp add azure-table --url ' + endpoint : 'claude mcp add --transport http azure-table ' + endpoint;
          const prompt = `Connect ${agent} to the Azure Periodic Table. Check whether azure-table is already configured with “${cli} mcp get azure-table”. If it’s missing, run “${command}”. If it points somewhere else, ask me before changing it. Then use search_resources to find Azure Files. If the tool isn’t available in this session, tell me how to reconnect and try it.`;
          return <TabsContent key={agent} value={agent} className="space-y-3">
            <div className="rounded-lg border">
              <CodeBlockHeader language={`Paste into ${agent}`} text={prompt} copyLabel="Copy setup prompt" />
              <p className="px-3 pb-3 pt-1 text-sm leading-relaxed [overflow-wrap:anywhere]">{prompt}</p>
            </div>
            <details className="text-sm">
              <summary className="cursor-pointer rounded-sm py-1 font-medium">Manual setup and server URL</summary>
              <div className="mt-2 space-y-3">
                <Snippet label={agent + ' command'} text={command} />
                <Snippet label="Server URL" text={endpoint} />
                <p>In VS Code, run <strong>MCP: Add Server</strong>, choose <strong>HTTP</strong>, and paste the URL.</p>
              </div>
            </details>
          </TabsContent>;
        })}
      </Tabs>
      <p className="text-sm"><strong>Try asking</strong> “Using the Azure Periodic Table, which private DNS zone should I use for Azure Files in Azure Government?”</p>
    </DialogContent>
  </Dialog>;
}
