'use client';

import { ChevronDown, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { MenuGroup } from '@/site/types';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/field';
import { cn, uid } from '@/lib/utils';

/** Editor do cardápio: categorias com itens (nome, descrição, preço). */
export function MenuEditor({
  groups,
  onChange,
}: {
  groups: MenuGroup[];
  onChange: (groups: MenuGroup[]) => void;
}) {
  const [openId, setOpenId] = useState<string | null>(groups[0]?.id ?? null);

  function updateGroup(id: string, patch: Partial<MenuGroup>) {
    onChange(groups.map((group) => (group.id === id ? { ...group, ...patch } : group)));
  }

  function addGroup() {
    const group: MenuGroup = { id: uid('grp'), title: 'Nova categoria', items: [] };
    onChange([...groups, group]);
    setOpenId(group.id);
  }

  return (
    <div className="flex flex-col gap-2">
      {groups.map((group) => {
        const open = openId === group.id;
        return (
          <div
            key={group.id}
            className={cn(
              'overflow-hidden rounded-[10px] border border-line bg-panel',
              open && 'shadow-card',
            )}
          >
            <div className="flex items-center gap-1 px-1.5">
              <button
                type="button"
                onClick={() => setOpenId(open ? null : group.id)}
                aria-expanded={open}
                className="flex min-w-0 flex-1 items-center gap-2 py-2.5 pl-1.5 text-left"
              >
                <span className="truncate text-[0.8125rem] font-medium">
                  {group.title}
                </span>
                <span className="shrink-0 text-[0.6875rem] text-ink-faint">
                  {group.items.length} itens
                </span>
              </button>
              <button
                type="button"
                onClick={() => onChange(groups.filter((g) => g.id !== group.id))}
                aria-label={`Remover ${group.title}`}
                className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpenId(open ? null : group.id)}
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
                <Input
                  value={group.title}
                  onChange={(e) => updateGroup(group.id, { title: e.target.value })}
                  placeholder="Nome da categoria"
                  className="text-xs font-medium"
                  aria-label="Nome da categoria"
                />

                {group.items.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-2 rounded-[10px] bg-line-soft/60 p-2.5"
                  >
                    <div className="flex gap-2">
                      <Input
                        value={item.name}
                        onChange={(e) =>
                          updateGroup(group.id, {
                            items: group.items.map((it, i) =>
                              i === index ? { ...it, name: e.target.value } : it,
                            ),
                          })
                        }
                        placeholder="Nome do prato"
                        className="text-xs"
                        aria-label="Nome do prato"
                      />
                      <Input
                        value={item.price}
                        onChange={(e) =>
                          updateGroup(group.id, {
                            items: group.items.map((it, i) =>
                              i === index ? { ...it, price: e.target.value } : it,
                            ),
                          })
                        }
                        placeholder="R$ 00"
                        className="w-24 shrink-0 text-xs"
                        aria-label="Preço"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateGroup(group.id, {
                            items: group.items.filter((_, i) => i !== index),
                          })
                        }
                        aria-label={`Remover ${item.name}`}
                        className="grid h-9.5 w-8 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <Textarea
                      value={item.description}
                      onChange={(e) =>
                        updateGroup(group.id, {
                          items: group.items.map((it, i) =>
                            i === index ? { ...it, description: e.target.value } : it,
                          ),
                        })
                      }
                      placeholder="Descrição do prato"
                      className="min-h-[3.5rem] text-xs"
                      aria-label="Descrição do prato"
                    />
                  </div>
                ))}

                <Button
                  variant="ghost"
                  size="sm"
                  className="justify-center"
                  onClick={() =>
                    updateGroup(group.id, {
                      items: [
                        ...group.items,
                        { id: uid('item'), name: 'Novo prato', description: '', price: '' },
                      ],
                    })
                  }
                >
                  <Plus className="h-3.5 w-3.5" />
                  Adicionar prato
                </Button>
              </div>
            ) : null}
          </div>
        );
      })}

      <Button variant="secondary" size="sm" onClick={addGroup} className="justify-center">
        <Plus className="h-3.5 w-3.5" />
        Adicionar categoria
      </Button>
    </div>
  );
}
