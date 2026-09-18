'use client';

import { useState } from 'react';
import { ArrowLeft, Check, Layers, Wand2 } from 'lucide-react';
import type { SectionInstance, SiteData } from '@/site/types';
import { getAlternatives, getSectionMeta } from '@/site/registry/sections';
import { generateSectionData } from '@/lib/content/generator';
import { Button } from '@/components/ui/button';
import { Field, Input, Select, Switch, Textarea } from '@/components/ui/field';
import { Modal } from '@/components/ui/modal';
import { ImageField } from './image-field';
import { cn } from '@/lib/utils';
import type { BuilderApi } from './use-builder';

export function SectionEditor({
  builder,
  section,
  onBack,
}: {
  builder: BuilderApi;
  section: SectionInstance;
  onBack: () => void;
}) {
  const [swapOpen, setSwapOpen] = useState(false);
  const meta = getSectionMeta(section.componentId);
  const site: SiteData = builder.site;

  if (!meta) {
    return (
      <div className="p-4 text-sm text-ink-soft">
        Componente <code>{section.componentId}</code> não existe mais no registro.
      </div>
    );
  }

  const alternatives = getAlternatives(section.componentId, site.template.segment);

  function set(key: string, value: string | boolean) {
    builder.setSectionData(section.id, { ...section.data, [key]: value });
  }

  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-10 flex items-center gap-2 border-b border-line bg-panel px-3 py-2.5">
        <button
          type="button"
          onClick={onBack}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-ink-soft hover:bg-line-soft hover:text-ink"
          aria-label="Voltar para a lista de seções"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.8125rem] font-medium">{meta.name}</p>
          <p className="truncate text-[0.6875rem] text-ink-faint">{meta.style}</p>
        </div>
      </header>

      <div className="flex flex-col gap-3 border-b border-line p-4">
        <Button
          variant="secondary"
          size="sm"
          className="justify-center"
          onClick={() => setSwapOpen(true)}
          disabled={alternatives.length < 2}
        >
          <Layers className="h-3.5 w-3.5" />
          Trocar design ({alternatives.length})
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="justify-center"
          onClick={() =>
            builder.setSectionData(
              section.id,
              generateSectionData(section.componentId, site.template.segment, site.company),
            )
          }
        >
          <Wand2 className="h-3.5 w-3.5" />
          Regerar textos desta seção
        </Button>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {meta.fields.map((field) => {
          const value = section.data[field.key];

          if (field.type === 'boolean') {
            return (
              <Switch
                key={field.key}
                label={field.label}
                checked={value !== false}
                onChange={(checked) => set(field.key, checked)}
              />
            );
          }

          if (field.type === 'image') {
            return (
              <ImageField
                key={field.key}
                label={field.label}
                value={String(value ?? '')}
                projectId={builder.projectId}
                onChange={(url) => set(field.key, url)}
              />
            );
          }

          if (field.type === 'select') {
            return (
              <Field key={field.key} label={field.label} help={field.help}>
                <Select
                  value={String(value ?? '')}
                  onChange={(e) => set(field.key, e.target.value)}
                >
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </Field>
            );
          }

          if (field.type === 'textarea') {
            return (
              <Field key={field.key} label={field.label} help={field.help}>
                <Textarea
                  value={String(value ?? '')}
                  placeholder={field.placeholder}
                  onChange={(e) => set(field.key, e.target.value)}
                />
              </Field>
            );
          }

          return (
            <Field key={field.key} label={field.label} help={field.help}>
              <Input
                value={String(value ?? '')}
                placeholder={field.placeholder}
                onChange={(e) => set(field.key, e.target.value)}
              />
            </Field>
          );
        })}

        {meta.collections?.length ? (
          <p className="rounded-[10px] bg-line-soft/70 p-3 text-[0.6875rem] leading-relaxed text-ink-soft">
            Esta seção exibe as listas{' '}
            <strong>{meta.collections.join(', ')}</strong> — edite o conteúdo delas na aba{' '}
            <strong>Conteúdo</strong>. Assim o conteúdo continua valendo se você trocar o
            design.
          </p>
        ) : null}
      </div>

      <Modal
        open={swapOpen}
        onClose={() => setSwapOpen(false)}
        title="Trocar design da seção"
        description="Mesma seção, outro layout. O conteúdo do cliente é preservado."
        size="lg"
      >
        <div className="grid gap-2.5 sm:grid-cols-2">
          {alternatives.map((option) => {
            const active = option.id === section.componentId;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  if (!active) builder.swapSection(section.id, option.id);
                  setSwapOpen(false);
                }}
                className={cn(
                  'rounded-panel border p-3.5 text-left transition-all',
                  active
                    ? 'border-ink bg-line-soft/60'
                    : 'border-line hover:border-ink/25 hover:shadow-card',
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[0.8125rem] font-medium">{option.name}</p>
                  {active ? <Check className="h-4 w-4 shrink-0" /> : null}
                </div>
                <p className="mt-1 text-[0.6875rem] leading-relaxed text-ink-faint">
                  {option.style}
                </p>
                <code className="mt-2 block text-[0.625rem] text-ink-faint">
                  {option.id}
                </code>
              </button>
            );
          })}
        </div>
      </Modal>
    </div>
  );
}
