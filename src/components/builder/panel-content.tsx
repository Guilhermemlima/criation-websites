'use client';

import { useConfirm } from '@/components/ui/confirm';
import { Plus, Trash2, Wand2 } from 'lucide-react';
import type { ContentLibrary } from '@/site/types';
import { getSegment } from '@/site/registry/segments';
import { buildContentLibrary } from '@/lib/content/generator';
import { Button } from '@/components/ui/button';
import { Field, Input, Textarea } from '@/components/ui/field';
import { PanelGroup } from './panel-group';
import { CollectionEditor, COLLECTION_CONFIG } from './collection-editor';
import { MenuEditor } from './menu-editor';
import type { BuilderApi } from './use-builder';
import { uid } from '@/lib/utils';

const COLLECTION_ORDER: Exclude<keyof ContentLibrary, 'menu'>[] = [
  'offers',
  'features',
  'testimonials',
  'faq',
  'team',
  'gallery',
  'stats',
];

export function PanelContent({ builder }: { builder: BuilderApi }) {
  const { site, projectId } = builder;
  const { company, content } = site;
  const segment = getSegment(site.template.segment);
  const isRestaurant = site.template.segment === 'restaurant';
  const confirm = useConfirm();

  return (
    <div className="flex flex-col">
      <PanelGroup title="Empresa" defaultOpen>
        <Field label="Nome">
          <Input
            value={company.name}
            onChange={(e) => builder.setCompany({ name: e.target.value })}
          />
        </Field>
        <Field label="Descrição curta">
          <Input
            value={company.tagline}
            onChange={(e) => builder.setCompany({ tagline: e.target.value })}
          />
        </Field>
        <Field label="Sobre a empresa">
          <Textarea
            value={company.description}
            onChange={(e) => builder.setCompany({ description: e.target.value })}
          />
        </Field>
        <div className="grid grid-cols-[1fr_5rem] gap-2">
          <Field label="Cidade">
            <Input
              value={company.city}
              onChange={(e) => builder.setCompany({ city: e.target.value })}
            />
          </Field>
          <Field label="UF">
            <Input
              value={company.state}
              maxLength={2}
              className="uppercase"
              onChange={(e) => builder.setCompany({ state: e.target.value })}
            />
          </Field>
        </div>
        <Field label="Endereço" help="Usado no mapa e nos dados estruturados.">
          <Input
            value={company.address}
            onChange={(e) => builder.setCompany({ address: e.target.value })}
          />
        </Field>
      </PanelGroup>

      <PanelGroup title="Contato e redes">
        <Field label="Telefone">
          <Input
            value={company.phone}
            onChange={(e) => builder.setCompany({ phone: e.target.value })}
          />
        </Field>
        <Field label="WhatsApp" help="Todos os botoes de WhatsApp usam este número.">
          <Input
            value={company.whatsapp}
            onChange={(e) => builder.setCompany({ whatsapp: e.target.value })}
          />
        </Field>
        <Field label="E-mail">
          <Input
            type="email"
            value={company.email}
            onChange={(e) => builder.setCompany({ email: e.target.value })}
          />
        </Field>
        <Field label="Instagram">
          <Input
            value={company.instagram}
            onChange={(e) => builder.setCompany({ instagram: e.target.value })}
          />
        </Field>
        <Field label="Facebook">
          <Input
            value={company.facebook}
            onChange={(e) => builder.setCompany({ facebook: e.target.value })}
          />
        </Field>
        <Field label="Site atual">
          <Input
            value={company.currentSite}
            onChange={(e) => builder.setCompany({ currentSite: e.target.value })}
          />
        </Field>
      </PanelGroup>

      <PanelGroup title="Horários" badge={company.hours.length}>
        <div className="flex flex-col gap-2">
          {company.hours.map((hour, index) => (
            <div key={hour.id} className="flex gap-2">
              <Input
                value={hour.label}
                placeholder="Seg a Sex"
                className="w-28 shrink-0 text-xs"
                aria-label="Dias"
                onChange={(e) =>
                  builder.setCompany({
                    hours: company.hours.map((h, i) =>
                      i === index ? { ...h, label: e.target.value } : h,
                    ),
                  })
                }
              />
              <Input
                value={hour.value}
                placeholder="08h as 18h"
                className="text-xs"
                aria-label="Horário"
                onChange={(e) =>
                  builder.setCompany({
                    hours: company.hours.map((h, i) =>
                      i === index ? { ...h, value: e.target.value } : h,
                    ),
                  })
                }
              />
              <button
                type="button"
                aria-label="Remover horário"
                onClick={() =>
                  builder.setCompany({
                    hours: company.hours.filter((_, i) => i !== index),
                  })
                }
                className="grid h-9.5 w-8 shrink-0 place-items-center rounded-md text-ink-faint hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          <Button
            variant="secondary"
            size="sm"
            className="justify-center"
            onClick={() =>
              builder.setCompany({
                hours: [...company.hours, { id: uid('hour'), label: '', value: '' }],
              })
            }
          >
            <Plus className="h-3.5 w-3.5" />
            Adicionar horário
          </Button>
        </div>
      </PanelGroup>

      {isRestaurant ? (
        <PanelGroup title="Cardápio" badge={content.menu.length}>
          <MenuEditor
            groups={content.menu}
            onChange={(menu) => builder.setContent('menu', menu)}
          />
        </PanelGroup>
      ) : null}

      {COLLECTION_ORDER.map((key) => (
        <PanelGroup
          key={key}
          title={
            key === 'offers' ? segment.offerLabel : COLLECTION_CONFIG[key].label
          }
          badge={content[key].length}
        >
          <CollectionEditor
            collectionKey={key}
            items={content[key]}
            projectId={projectId}
            onChange={(items) => builder.setContent(key, items)}
          />
        </PanelGroup>
      ))}

      <div className="border-t border-line p-4">
        <Button
          variant="secondary"
          size="sm"
          className="w-full justify-center"
          onClick={async () => {
            const ok = await confirm({
              title: 'Regerar o conteúdo do segmento?',
              description:
                'Os textos das seções são mantidos, mas as listas (serviços, depoimentos, dúvidas...) voltam ao padrão.',
              confirmLabel: 'Regerar',
            });
            if (!ok) return;
            builder.replaceSite({
              ...site,
              content: buildContentLibrary(site.template.segment, site.company),
            });
          }}
        >
          <Wand2 className="h-3.5 w-3.5" />
          Regerar conteúdo do segmento
        </Button>
        <p className="mt-2 text-[0.6875rem] leading-relaxed text-ink-faint">
          Gerador local, sem IA: usa o pacote de conteúdo do segmento com os dados do
          cliente.
        </p>
      </div>
    </div>
  );
}
