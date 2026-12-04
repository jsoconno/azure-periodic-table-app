'use client';

import * as Tooltip from '@radix-ui/react-tooltip';

export const TooltipProvider = Tooltip.Provider;

export function ActionTooltip({ label, children }: { label: string; children: React.ReactElement }) {
  return <Tooltip.Root>
    <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
    <Tooltip.Portal>
      <Tooltip.Content side="bottom" sideOffset={6} collisionPadding={8}
        className="z-50 rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md">
        {label}
      </Tooltip.Content>
    </Tooltip.Portal>
  </Tooltip.Root>;
}
