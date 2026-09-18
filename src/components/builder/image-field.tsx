'use client';

import { useRef, useState } from 'react';
import { ImagePlus, Loader2, X } from 'lucide-react';
import { uploadImage } from '@/lib/projects/client';
import { Field, Input } from '@/components/ui/field';
import { cn } from '@/lib/utils';

/**
 * Campo de imagem: aceita upload (grava em public/uploads/<projeto>)
 * ou uma URL externa colada manualmente.
 */
export function ImageField({
  label,
  value,
  projectId,
  onChange,
  compact,
}: {
  label?: string;
  value: string;
  projectId: string;
  onChange: (url: string) => void;
  compact?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleFile(file: File) {
    setBusy(true);
    setError('');
    try {
      onChange(await uploadImage(file, projectId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha no envio.');
    } finally {
      setBusy(false);
    }
  }

  const control = (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={cn(
          'relative grid shrink-0 place-items-center overflow-hidden rounded-[10px] border border-dashed border-line bg-line-soft/60 transition-colors hover:border-ink/30',
          compact ? 'h-9.5 w-9.5' : 'h-14 w-14',
        )}
        aria-label={label ? `Enviar ${label}` : 'Enviar imagem'}
      >
        {busy ? (
          <Loader2 className="h-4 w-4 animate-spin text-ink-faint" />
        ) : value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-full w-full object-cover" />
        ) : (
          <ImagePlus className="h-4 w-4 text-ink-faint" />
        )}
      </button>

      <div className="relative flex-1">
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Envie um arquivo ou cole uma URL"
          className={cn('text-xs', value && 'pr-8')}
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-1/2 right-1.5 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-md text-ink-faint hover:bg-line-soft hover:text-ink"
            aria-label="Remover imagem"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/avif,image/svg+xml"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
          e.target.value = '';
        }}
      />
    </div>
  );

  if (!label) return control;
  return (
    <Field label={label} help={error || undefined}>
      {control}
    </Field>
  );
}
