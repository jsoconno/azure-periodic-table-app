'use client';

import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { ChatBox } from './chatbox';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

type ServiceChoice = { id: string; name: string };

export default function ServiceAssistant({ service, choices }: { service?: ServiceChoice; choices?: ServiceChoice[] }) {
  const [dialog, setDialog] = useState<HTMLDialogElement | null>(null);
  const [selection, setSelection] = useState('');
  const current = service ?? choices?.find(item => item.id === selection);
  return <>
    <button type="button" aria-haspopup="dialog" onClick={() => dialog?.showModal()} className="fixed bottom-4 right-4 z-40 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow-lg sm:bottom-6 sm:right-6">
      <MessageCircle size={17} />Ask AI
    </button>
    <dialog ref={setDialog} aria-labelledby="assistant-heading" className="service-assistant rounded-2xl border bg-background p-0 text-foreground shadow-xl backdrop:bg-black/20" onClick={e => {
      if (e.target === e.currentTarget) {
        const box = e.currentTarget.getBoundingClientRect();
        if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) e.currentTarget.close();
      }
    }}>
      <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-background px-5 py-3">
        <h2 id="assistant-heading" className="font-semibold">Service assistant</h2>
        <button type="button" onClick={() => dialog?.close()} aria-label="Close assistant" className="nav-icon"><X size={18}/></button>
      </div>
      <div className="p-5">
        {service ? <p className="text-sm font-medium capitalize">{service.name}</p> : <div className="text-sm">
          <label htmlFor="assistant-service">Azure service</label>
          <Select value={selection} onValueChange={setSelection}>
            <SelectTrigger id="assistant-service" className="mt-2 capitalize"><SelectValue placeholder="Choose a service" /></SelectTrigger>
            <SelectContent container={dialog}>
              {choices?.map(item => <SelectItem key={item.id} value={item.id} className="capitalize">{item.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>}
        {current && <ChatBox key={current.id} serviceId={current.id} />}
      </div>
    </dialog>
  </>;
}
