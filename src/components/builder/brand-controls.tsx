'use client';

import { useRef, useState } from 'react';
import { ImagePlus, Loader2, Trash2, Wand2 } from 'lucide-react';
import type { Branding } from '@/site/types';
import { PRESET_LIST } from '@/site/theme/presets';
import { extractColors, paletteFromColors } from '@/lib/color/extract';
import { uploadImage } from '@/lib/projects/client';
import { ColorInput, Field } from '@/components/ui/field';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/* Logo                                                                */
/* ------------------------------------------------------------------ */

export function LogoField({
  value,
  projectId,
  onChange,
  onColors,
}: {
  value: string;
  projectId: string;
  onChange: (url: string) => void;
  onColors?: (colors: string[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleFile(file: File) {
    setBusy(true);
    setError('');
    try {
      if (onColors) {
        const colors = await extractColors(file);
        onColors(colors);
      }
      const url = await uploadImage(file, projectId);
      onChange(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha ao enviar a logo.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Field label="Logo" help={error || 'PNG ou SVG com fundo transparente funciona melhor.'}>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={cn(
            'grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-panel border border-dashed border-line bg-line-soft/60 transition-colors hover:border-ink/30',
            error && 'border-red-300',
          )}
          aria-label="Enviar logo"
        >
          {busy ? (
            <Loader2 className="h-5 w-5 animate-spin text-ink-faint" />
          ) : value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Logo" className="h-full w-full object-contain p-2" />
          ) : (
            <ImagePlus className="h-5 w-5 text-ink-faint" />
          )}
        </button>

        <div className="flex flex-col gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
          >
            {value ? 'Trocar logo' : 'Enviar logo'}
          </Button>
          {value ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onChange('')}
              className="justify-start"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remover
            </Button>
          ) : null}
        </div>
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
    </Field>
  );
}

/* ------------------------------------------------------------------ */
/* Cores detectadas                                                    */
/* ------------------------------------------------------------------ */

export function DetectedColors({
  colors,
  branding,
  onApply,
}: {
  colors: string[];
  branding: Branding;
  onApply: (branding: Branding) => void;
}) {
  if (!colors.length) return null;

  return (
    <div className="rounded-panel border border-line bg-line-soft/50 p-3.5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.8125rem] font-medium">Cores detectadas na logo</p>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => {
            const palette = paletteFromColors(colors, branding);
            onApply({ ...branding, ...palette });
          }}
        >
          <Wand2 className="h-3.5 w-3.5" />
          Aplicar
        </Button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {colors.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => onApply({ ...branding, primary: color })}
            className="group flex items-center gap-2 rounded-lg border border-line bg-panel py-1 pr-2.5 pl-1 text-[0.6875rem] font-medium transition-colors hover:border-ink/25"
            title={`Usar ${color} como cor primaria`}
          >
            <span
              className="h-5 w-5 rounded-md border border-black/10"
              style={{ backgroundColor: color }}
            />
            <span className="font-mono uppercase">{color}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Presets                                                             */
/* ------------------------------------------------------------------ */

export function PresetPicker({
  value,
  onChange,
  columns = 4,
}: {
  value: Branding['preset'];
  onChange: (preset: Branding['preset'], withPalette: boolean) => void;
  columns?: 2 | 4;
}) {
  const [withPalette, setWithPalette] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.8125rem] font-medium">Estilo visual</p>
        <label className="flex cursor-pointer items-center gap-2 text-[0.6875rem] text-ink-soft">
          <input
            type="checkbox"
            checked={withPalette}
            onChange={(e) => setWithPalette(e.target.checked)}
            className="h-3.5 w-3.5 accent-[#16161a]"
          />
          aplicar cores do estilo
        </label>
      </div>

      <div
        className={cn(
          'grid gap-2',
          columns === 2 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4',
        )}
      >
        {PRESET_LIST.map((preset) => {
          const active = value === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onChange(preset.id, withPalette)}
              aria-pressed={active}
              title={preset.description}
              className={cn(
                'overflow-hidden rounded-[10px] border bg-panel text-left transition-all',
                active ? 'border-ink shadow-pop' : 'border-line hover:border-ink/25',
              )}
            >
              <div
                className="flex h-10 items-end gap-1 px-2 pb-2"
                style={{ backgroundColor: preset.suggestedPalette.background }}
              >
                {(['primary', 'accent', 'secondary'] as const).map((key) => (
                  <span
                    key={key}
                    className="h-4 flex-1"
                    style={{
                      backgroundColor: preset.suggestedPalette[key],
                      borderRadius: preset.radius,
                    }}
                  />
                ))}
              </div>
              <p className="border-t border-line px-2.5 py-1.5 text-[0.6875rem] font-medium">
                {preset.name}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Paleta                                                              */
/* ------------------------------------------------------------------ */

const COLOR_FIELDS: { key: keyof Omit<Branding, 'preset'>; label: string }[] = [
  { key: 'primary', label: 'Cor primaria' },
  { key: 'secondary', label: 'Cor secundaria' },
  { key: 'accent', label: 'Cor de destaque' },
  { key: 'background', label: 'Fundo' },
  { key: 'foreground', label: 'Texto' },
  { key: 'muted', label: 'Texto secundario' },
];

export function PaletteEditor({
  branding,
  onChange,
}: {
  branding: Branding;
  onChange: (branding: Branding) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {COLOR_FIELDS.map((field) => (
        <ColorInput
          key={field.key}
          label={field.label}
          value={branding[field.key]}
          // Sem normalizar aqui: normalizar a cada tecla impediria digitar o hex.
          onChange={(value) => onChange({ ...branding, [field.key]: value })}
        />
      ))}
    </div>
  );
}
