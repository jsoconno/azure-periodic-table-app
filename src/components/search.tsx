import { cn } from '@/lib/utils';
import { Command, CommandInput } from './ui/command';

interface props extends React.HTMLAttributes<HTMLDivElement> {
  setTextSearch: (value: string) => void;
  openSearchResult: () => void;
}

export default function Search({ setTextSearch, className, openSearchResult }: props) {
  return (
    <Command
      className={cn(
        'rounded-lg border w-96 flex h-12 border-input bg-background ',
        className
      )}
    >
      <CommandInput
        onKeyDown={(event) => { if (event.key === 'Enter') openSearchResult(); }}
        onValueChange={(value) => setTextSearch(value)}
        className={`bg-transparent w-96 dark:text-white text-black`}
        placeholder="Search Azure resources..."
      />
    </Command>
  );
}
