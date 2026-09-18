'use client';

import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Grupo recolhível usado nos painéis laterais do builder. */
export function PanelGroup({
  title,
  badge,
  children,
  defaultOpen,
}: {
  title: string;
  badge?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(Boolean(defaultOpen));

  return (
    <section className="border-b border-line last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-2 px-4 py-3 text-left transition-colors hover:bg-line-soft/60"
      >
        <span className="flex-1 text-[0.8125rem] font-medium">{title}</span>
        {badge ? (
          <span className="rounded-full bg-line-soft px-2 py-0.5 text-[0.625rem] text-ink-faint">
            {badge}
          </span>
        ) : null}
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 shrink-0 text-ink-faint transition-transform',
            open && 'rotate-180',
          )}
        />
      </button>
      {open ? <div className="flex flex-col gap-4 px-4 pt-1 pb-5">{children}</div> : null}
    </section>
  );
}
