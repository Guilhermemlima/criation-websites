'use client';

import type { ComponentProps, ReactNode } from 'react';
import { useId } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { normalizeHex } from '@/site/theme/color';

const CONTROL =
  'w-full rounded-[10px] border border-line bg-panel px-3 text-sm text-ink transition-colors placeholder:text-ink-faint focus:border-ink/25 focus:outline-none focus-visible:outline-none disabled:opacity-50';

export function Field({
  label,
  help,
  children,
  htmlFor,
  className,
  action,
}: {
  label?: string;
  help?: string;
  children: ReactNode;
  htmlFor?: string;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label ? (
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={htmlFor}
            className="text-[0.8125rem] leading-none font-medium text-ink-soft"
          >
            {label}
          </label>
          {action}
        </div>
      ) : null}
      {children}
      {help ? <p className="text-xs leading-snug text-ink-faint">{help}</p> : null}
    </div>
  );
}

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input className={cn(CONTROL, 'h-9.5', className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(CONTROL, 'min-h-[5.5rem] resize-y py-2.5 leading-relaxed', className)}
      {...props}
    />
  );
}

export function Select({ className, children, ...props }: ComponentProps<'select'>) {
  return (
    <select className={cn(CONTROL, 'h-9.5 cursor-pointer pr-8', className)} {...props}>
      {children}
    </select>
  );
}

export function Switch({
  checked,
  onChange,
  label,
  id,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label?: string;
  id?: string;
}) {
  const generated = useId();
  const inputId = id ?? generated;
  return (
    <label
      htmlFor={inputId}
      className="flex cursor-pointer items-center justify-between gap-3"
    >
      {label ? (
        <span className="text-[0.8125rem] font-medium text-ink-soft">{label}</span>
      ) : null}
      <button
        type="button"
        id={inputId}
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative h-5.5 w-9.5 shrink-0 rounded-full transition-colors duration-200',
          checked ? 'bg-ink' : 'bg-line',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform duration-200',
            checked && 'translate-x-4',
          )}
        />
      </button>
    </label>
  );
}

/** Entrada de cor com amostra clicavel e campo hexadecimal. */
export function ColorInput({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  const id = useId();
  const hex = normalizeHex(value);
  return (
    <Field label={label} htmlFor={id}>
      <div className="flex items-center gap-2">
        <span className="relative h-9.5 w-9.5 shrink-0 overflow-hidden rounded-[10px] border border-line">
          <input
            type="color"
            value={hex}
            onChange={(e) => onChange(e.target.value)}
            className="absolute -inset-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)] cursor-pointer border-0 p-0"
            aria-label={`${label} — seletor`}
          />
        </span>
        <Input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          className="font-mono text-xs uppercase"
        />
      </div>
    </Field>
  );
}

export function CheckCard({
  selected,
  onSelect,
  title,
  description,
  badge,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  title: string;
  description?: string;
  badge?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        'group relative w-full rounded-panel border bg-panel p-4 text-left transition-all duration-150',
        selected
          ? 'border-ink shadow-pop'
          : 'border-line hover:border-ink/25 hover:shadow-card',
      )}
    >
      {children}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{title}</p>
          {description ? (
            <p className="mt-1 text-xs leading-snug text-ink-faint">{description}</p>
          ) : null}
        </div>
        {badge ?? (
          <span
            className={cn(
              'mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full border transition-colors',
              selected ? 'border-ink bg-ink text-white' : 'border-line',
            )}
          >
            {selected ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
          </span>
        )}
      </div>
    </button>
  );
}
