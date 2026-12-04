'use client';

import { useId, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { ChatBox, useServiceChat } from './chatbox';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

type ServiceChoice = { id: string; name: string };

export default function ServiceAssistant({ service, choices }: { service?: ServiceChoice; choices?: ServiceChoice[] }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selection, setSelection] = useState('');
  const chat = useServiceChat(service?.id ?? selection);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  const panelId = useId();
  function closePanel() {
    setOpen(false);
    setPickerOpen(false);
    opener.current?.focus({ preventScroll: true });
  }
  return <>
    <Button ref={opener} type="button" aria-expanded={open} aria-controls={open ? panelId : undefined}
      className="chat-launcher fixed bottom-4 right-4 z-40 h-11 gap-2 rounded-lg shadow-lg sm:bottom-6 sm:right-6"
      onClick={() => setOpen(previous => !previous)}>
      <MessageCircle size={17} />Ask AI
    </Button>
    {open && <aside id={panelId} aria-label="Service assistant" className="chat-dock" onKeyDown={event => {
      if (event.key === 'Escape' && !pickerOpen && !event.defaultPrevented) closePanel();
    }}>
      <div className="flex shrink-0 items-center justify-between border-b px-4 py-2">
        <h2 className="font-semibold">Service assistant</h2>
        <Button type="button" variant="ghost" size="icon" aria-label="Close assistant" onClick={closePanel}><X size={16} /></Button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-2 p-4">
        {service ? <p className="text-sm font-medium capitalize">{service.name}</p> : <div className="text-sm">
          <label htmlFor="assistant-service">Azure service</label>
          <Select open={pickerOpen} onOpenChange={setPickerOpen} value={selection} onValueChange={value => { chat.reset(); setSelection(value); }}>
            <SelectTrigger id="assistant-service" className="mt-2 capitalize"><SelectValue placeholder="Choose a service" /></SelectTrigger>
            <SelectContent>
              {choices?.map(item => <SelectItem key={item.id} value={item.id} className="capitalize">{item.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>}
        {(service || selection) && <ChatBox chat={chat} />}
      </div>
    </aside>}
  </>;
}
