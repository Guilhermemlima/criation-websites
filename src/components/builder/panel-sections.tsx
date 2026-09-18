'use client';

import { useConfirm } from '@/components/ui/confirm';
import { useState } from 'react';
import { Eye, EyeOff, GripVertical, Plus, Settings2, Trash2 } from 'lucide-react';
import type { SectionType } from '@/site/types';
import {
  createSectionInstance,
  getSectionMeta,
  getSectionsBySegment,
} from '@/site/registry/sections';
import { generateSectionData } from '@/lib/content/generator';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { cn } from '@/lib/utils';
import { SectionEditor } from './section-editor';
import { useSortable } from './use-sortable';
import type { BuilderApi } from './use-builder';

const TYPE_LABELS: Record<SectionType, string> = {
  navbar: 'Navbar',
  hero: 'Hero',
  about: 'Sobre',
  features: 'Diferenciais',
  offers: 'Serviços',
  menu: 'Cardápio',
  gallery: 'Galeria',
  team: 'Equipe',
  stats: 'Números',
  testimonials: 'Depoimentos',
  faq: 'Dúvidas',
  cta: 'Chamada',
  contact: 'Contato',
  footer: 'Rodapé',
};

export function PanelSections({ builder }: { builder: BuilderApi }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const confirm = useConfirm();

  const { site } = builder;
  const sortable = useSortable(site.sections.length, builder.moveSection);
  const selected = site.sections.find((s) => s.id === selectedId);

  if (selected) {
    return (
      <SectionEditor
        builder={builder}
        section={selected}
        onBack={() => setSelectedId(null)}
      />
    );
  }

  return (
    <div className="flex flex-col p-3">
      <p className="px-1 pb-2.5 text-[0.6875rem] leading-relaxed text-ink-faint">
        Arraste pela alça (ou use as setas) para reordenar. Clique em uma seção para
        editar os textos ou trocar o design.
      </p>

      <ul className="flex flex-col gap-1.5">
        {site.sections.map((section, index) => {
          const meta = getSectionMeta(section.componentId);
          return (
            <li
              key={section.id}
              ref={sortable.itemRef(index)}
              className={cn(
                'group flex items-center gap-0.5 rounded-[10px] border border-line bg-panel pr-1 transition-all',
                sortable.itemState(index) === 'dragging' && 'opacity-40',
                sortable.itemState(index) === 'target' && 'border-accentline ring-2 ring-accentline/30',
                !section.enabled && 'bg-line-soft/50',
              )}
            >
              <span
                {...sortable.handleProps(index)}
                className="grid h-10 w-6 shrink-0 cursor-grab place-items-center rounded-md text-ink-faint select-none active:cursor-grabbing"
              >
                <GripVertical className="h-3.5 w-3.5" aria-hidden="true" />
              </span>

              <button
                type="button"
                onClick={() => setSelectedId(section.id)}
                className="flex min-w-0 flex-1 flex-col py-2 text-left"
              >
                <span
                  className={cn(
                    'truncate text-[0.8125rem]',
                    !section.enabled && 'text-ink-faint line-through',
                  )}
                >
                  {meta ? TYPE_LABELS[meta.type] : 'Desconhecida'}
                </span>
                <span className="truncate text-[0.6875rem] text-ink-faint">
                  {meta?.name ?? section.componentId}
                </span>
              </button>

              <button
                type="button"
                onClick={() => builder.toggleSection(section.id)}
                aria-label={section.enabled ? 'Desativar seção' : 'Ativar seção'}
                className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-line-soft hover:text-ink"
              >
                {section.enabled ? (
                  <Eye className="h-3.5 w-3.5" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setSelectedId(section.id)}
                aria-label="Editar seção"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-line-soft hover:text-ink"
              >
                <Settings2 className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={async () => {
                  const ok = await confirm({
                    title: 'Remover esta seção?',
                    description: 'Se quiser só esconder, use o ícone de olho.',
                    confirmLabel: 'Remover',
                  });
                  if (ok) builder.removeSection(section.id);
                }}
                aria-label="Remover seção"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-ink-faint opacity-0 transition-opacity group-hover:opacity-100 hover:bg-red-50 hover:text-red-600 focus-visible:opacity-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </li>
          );
        })}
      </ul>

      <Button
        variant="secondary"
        size="sm"
        className="mt-3 justify-center"
        onClick={() => setAddOpen(true)}
      >
        <Plus className="h-3.5 w-3.5" />
        Adicionar seção
      </Button>

      <AddSectionModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        builder={builder}
      />
    </div>
  );
}

function AddSectionModal({
  open,
  onClose,
  builder,
}: {
  open: boolean;
  onClose: () => void;
  builder: BuilderApi;
}) {
  const { site } = builder;
  const available = getSectionsBySegment(site.template.segment).filter(
    (meta) => meta.type !== 'navbar' && meta.type !== 'footer',
  );

  const grouped = new Map<SectionType, typeof available>();
  for (const meta of available) {
    const list = grouped.get(meta.type) ?? [];
    list.push(meta);
    grouped.set(meta.type, list);
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Adicionar seção"
      description="A seção entra no fim da página, já com conteúdo do segmento."
      size="lg"
    >
      <div className="flex flex-col gap-5">
        {[...grouped.entries()].map(([type, metas]) => (
          <section key={type}>
            <p className="mb-2 text-[0.6875rem] font-semibold tracking-[0.1em] text-ink-faint uppercase">
              {TYPE_LABELS[type]}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {metas.map((meta) => (
                <button
                  key={meta.id}
                  type="button"
                  onClick={() => {
                    const instance = createSectionInstance(meta.id, {
                      data: generateSectionData(
                        meta.id,
                        site.template.segment,
                        site.company,
                      ),
                    });
                    // Antes do rodapé, se houver.
                    const footerIndex = site.sections.findIndex(
                      (s) => getSectionMeta(s.componentId)?.type === 'footer',
                    );
                    builder.addSection(
                      instance,
                      footerIndex >= 0 ? footerIndex : undefined,
                    );
                    onClose();
                  }}
                  className="rounded-[10px] border border-line p-3 text-left transition-all hover:border-ink/25 hover:shadow-card"
                >
                  <p className="text-[0.8125rem] font-medium">{meta.name}</p>
                  <p className="mt-0.5 text-[0.6875rem] leading-relaxed text-ink-faint">
                    {meta.style}
                  </p>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Modal>
  );
}
