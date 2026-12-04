'use client';

import { useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { ChatBox, useServiceChat } from './chatbox';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

type ServiceChoice = { id: string; name: string };

export default function ServiceAssistant({ service, choices }: { service?: ServiceChoice; choices?: ServiceChoice[] }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selection, setSelection] = useState('');
  const chat = useServiceChat(service?.id ?? selection);
  const opener = useRef<HTMLButtonElement | null>(null);
  return <Dialog>
    {service && <DialogTrigger asChild>
      <Button className="h-11 gap-2" onClick={event => { opener.current = event.currentTarget; }}>
        <MessageCircle size={17} />Chat about this service
      </Button>
    </DialogTrigger>}
    <DialogTrigger asChild>
      <Button className="fixed bottom-4 right-4 z-40 h-11 gap-2 rounded-lg shadow-lg sm:bottom-6 sm:right-6" onClick={event => { opener.current = event.currentTarget; }}>
        <MessageCircle size={17} />Ask AI
      </Button>
    </DialogTrigger>
    <DialogContent aria-describedby={undefined} placement="corner" onEscapeKeyDown={event => {
      if (pickerOpen) {
        event.preventDefault();
        setPickerOpen(false);
      }
    }} onCloseAutoFocus={event => {
      event.preventDefault();
      opener.current?.focus({ preventScroll: true });
    }}>
      <div className="border-b px-5 py-5"><DialogTitle>Service assistant</DialogTitle></div>
      <div className="p-5">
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
    </DialogContent>
  </Dialog>;
}
