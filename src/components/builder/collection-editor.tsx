'use client';

import { useState } from 'react';
import { ChevronDown, GripVertical, Plus, Trash2 } from 'lucide-react';
import type { ContentLibrary } from '@/site/types';
import { SITE_ICON_NAMES } from '@/site/ui/Icon';
import { Icon } from '@/site/ui/Icon';
import { Button } from '@/components/ui/button';
import { Field, Input, Select, Textarea } from '@/components/ui/field';
import { ImageField } from './image-field';
import { useSortable } from './use-sortable';
import { uid } from '@/lib/utils';
import { cn } from '@/lib/utils';

type ItemFieldType = 'text' | 'textarea' | 'image' | 'icon' | 'rating';

interface ItemField {
  key: string;
  label: string;
  type: ItemFieldType;
  placeholder?: string;
}

interface CollectionConfig {
  label: string;
  singular: string;
  /** Campo usado como título na lista recolhida. */
  titleKey: string;
  fields: ItemField[];
  create: () => Record<string, unknown>;
}

export const COLLECTION_CONFIG: Record<
  Exclude<keyof ContentLibrary, 'menu'>,
  CollectionConfig
> = {
  offers: {
    label: 'Serviços / Produtos',
    singular: 'item',
    titleKey: 'title',
    fields: [
      { key: 'title', label: 'Título', type: 'text' },
      { key: 'description', label: 'Descrição', type: 'textarea' },
      { key: 'price', label: 'Preço', type: 'text', placeholder: 'A partir de R$ 00' },
      { key: 'icon', label: 'Ícone', type: 'icon' },
      { key: 'image', label: 'Imagem', type: 'image' },
    ],
    create: () => ({
      id: uid('offer'),
      title: 'Novo item',
      description: '',
      price: '',
      image: '',
      icon: 'sparkles',
    }),
  },
  features: {
    label: 'Diferenciais',
    singular: 'diferencial',
    titleKey: 'title',
    fields: [
      { key: 'title', label: 'Título', type: 'text' },
      { key: 'description', label: 'Descrição', type: 'textarea' },
      { key: 'icon', label: 'Ícone', type: 'icon' },
    ],
    create: () => ({
      id: uid('feat'),
      title: 'Novo diferencial',
      description: '',
      icon: 'check',
    }),
  },
  team: {
    label: 'Equipe',
    singular: 'integrante',
    titleKey: 'name',
    fields: [
      { key: 'name', label: 'Nome', type: 'text' },
      { key: 'role', label: 'Função', type: 'text' },
      { key: 'bio', label: 'Mini biografia', type: 'textarea' },
      { key: 'photo', label: 'Foto', type: 'image' },
    ],
    create: () => ({ id: uid('member'), name: 'Novo integrante', role: '', bio: '', photo: '' }),
  },
  testimonials: {
    label: 'Depoimentos',
    singular: 'depoimento',
    titleKey: 'name',
    fields: [
      { key: 'name', label: 'Nome', type: 'text' },
      { key: 'role', label: 'Descrição', type: 'text', placeholder: 'Cliente' },
      { key: 'text', label: 'Depoimento', type: 'textarea' },
      { key: 'rating', label: 'Estrelas', type: 'rating' },
      { key: 'photo', label: 'Foto', type: 'image' },
    ],
    create: () => ({
      id: uid('depo'),
      name: 'Novo cliente',
      role: 'Cliente',
      text: '',
      rating: 5,
      photo: '',
    }),
  },
  faq: {
    label: 'Dúvidas frequentes',
    singular: 'pergunta',
    titleKey: 'question',
    fields: [
      { key: 'question', label: 'Pergunta', type: 'text' },
      { key: 'answer', label: 'Resposta', type: 'textarea' },
    ],
    create: () => ({ id: uid('faq'), question: 'Nova pergunta', answer: '' }),
  },
  gallery: {
    label: 'Galeria',
    singular: 'imagem',
    titleKey: 'alt',
    fields: [
      { key: 'src', label: 'Imagem', type: 'image' },
      { key: 'alt', label: 'Descrição (alt)', type: 'text' },
    ],
    create: () => ({ id: uid('img'), src: '', alt: 'Nova imagem' }),
  },
  stats: {
    label: 'Números',
    singular: 'número',
    titleKey: 'value',
    fields: [
      { key: 'value', label: 'Valor', type: 'text', placeholder: '10 anos' },
      { key: 'label', label: 'Legenda', type: 'text' },
    ],
    create: () => ({ id: uid('stat'), value: '100+', label: 'Clientes' }),
  },
};

export function CollectionEditor<K extends Exclude<keyof ContentLibrary, 'menu'>>({
  collectionKey,
  items,
  projectId,
  onChange,
}: {
  collectionKey: K;
  items: ContentLibrary[K];
  projectId: string;
  onChange: (items: ContentLibrary[K]) => void;
}) {
  const config = COLLECTION_CONFIG[collectionKey];
  const [openId, setOpenId] = useState<string | null>(null);

  const list = items as unknown as Record<string, unknown>[];

  function update(index: number, key: string, value: unknown) {
    const next = list.map((item, i) => (i === index ? { ...item, [key]: value } : item));
    onChange(next as unknown as ContentLibrary[K]);
  }

  function remove(index: number) {
    onChange(list.filter((_, i) => i !== index) as unknown as ContentLibrary[K]);
  }

  function add() {
    const item = config.create();
    onChange([...list, item] as unknown as ContentLibrary[K]);
    setOpenId(String(item.id));
  }

  function move(from: number, to: number) {
    if (from === to || to < 0 || to >= list.length) return;
    const next = [...list];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next as unknown as ContentLibrary[K]);
  }

  const sortable = useSortable(list.length, move);

  return (
    <div className="flex flex-col gap-2">
      {list.map((item, index) => {
        const id = String(item.id);
        const open = openId === id;
        const title = String(item[config.titleKey] || `${config.singular} ${index + 1}`);

        return (
          <div
            key={id}
            ref={sortable.itemRef(index)}
            className={cn(
              'overflow-hidden rounded-[10px] border border-line bg-panel transition-shadow',
              sortable.itemState(index) === 'dragging' && 'opacity-50',
              sortable.itemState(index) === 'target' && 'border-accentline ring-2 ring-accentline/30',
              open && 'shadow-card',
            )}
          >
            <div className="flex items-center gap-1 pr-1.5">
              <span
                {...sortable.handleProps(index)}
                className="grid h-9 w-6 shrink-0 cursor-grab place-items-center rounded-md text-ink-faint select-none active:cursor-grabbing"
              >
                <GripVertical className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <button
                type="button"
                onClick={() => setOpenId(open ? null : id)}
                aria-expanded={open}
                className="flex min-w-0 flex-1 items-center gap-2 py-2 text-left"
              >
                <span className="truncate text-[0.8125rem]">{title}</span>
              </button>
              <button
                type="button"
                onClick={() => remove(index)}
                aria-label={`Remover ${title}`}
                className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpenId(open ? null : id)}
                aria-label={open ? 'Recolher' : 'Expandir'}
                className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-line-soft"
              >
                <ChevronDown
                  className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')}
                />
              </button>
            </div>

            {open ? (
              <div className="flex flex-col gap-3 border-t border-line p-3">
                {config.fields.map((field) => (
                  <ItemFieldControl
                    key={field.key}
                    field={field}
                    value={item[field.key]}
                    projectId={projectId}
                    onChange={(value) => update(index, field.key, value)}
                  />
                ))}
              </div>
            ) : null}
          </div>
        );
      })}

      <Button variant="secondary" size="sm" onClick={add} className="justify-center">
        <Plus className="h-3.5 w-3.5" />
        Adicionar {config.singular}
      </Button>
    </div>
  );
}

function ItemFieldControl({
  field,
  value,
  projectId,
  onChange,
}: {
  field: ItemField;
  value: unknown;
  projectId: string;
  onChange: (value: unknown) => void;
}) {
  if (field.type === 'image') {
    return (
      <ImageField
        label={field.label}
        value={String(value ?? '')}
        projectId={projectId}
        onChange={onChange}
      />
    );
  }

  if (field.type === 'textarea') {
    return (
      <Field label={field.label}>
        <Textarea
          value={String(value ?? '')}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          className="min-h-[4.5rem] text-xs"
        />
      </Field>
    );
  }

  if (field.type === 'rating') {
    return (
      <Field label={field.label}>
        <Select
          value={String(value ?? 5)}
          onChange={(e) => onChange(Number(e.target.value))}
        >
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n} estrela{n > 1 ? 's' : ''}
            </option>
          ))}
        </Select>
      </Field>
    );
  }

  if (field.type === 'icon') {
    return (
      <Field label={field.label}>
        <div className="flex items-center gap-2">
          <span className="grid h-9.5 w-9.5 shrink-0 place-items-center rounded-[10px] border border-line bg-line-soft text-ink-soft">
            <Icon name={String(value ?? 'sparkles')} className="h-4 w-4" />
          </span>
          <Select
            value={String(value ?? 'sparkles')}
            onChange={(e) => onChange(e.target.value)}
          >
            {SITE_ICON_NAMES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
        </div>
      </Field>
    );
  }

  return (
    <Field label={field.label}>
      <Input
        value={String(value ?? '')}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.placeholder}
        className="text-xs"
      />
    </Field>
  );
}
