import type { SectionMeta, SectionProps } from '../../types';
import { Container, SectionHeading, SectionShell } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';

export const meta: SectionMeta = {
  id: 'menu-01',
  name: 'Cardápio — Lista Clássica',
  type: 'menu',
  style: 'Categorias em duas colunas com linha pontilhada até o preço',
  segments: ['restaurant'],
  collections: ['menu'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'note', label: 'Observacao final', type: 'text', placeholder: 'Cardápio sujeito a alterações' },
    { key: 'ctaLabel', label: 'Botao final', type: 'text' },
    { key: 'ctaAction', label: 'Ação do botao', type: 'select', options: CTA_OPTIONS },
  ],
  defaults: {
    eyebrow: 'Cardápio',
    title: '',
    description: '',
    note: '',
    ctaLabel: 'Fazer um pedido',
    ctaAction: 'whatsapp',
  },
};

export function Component({ data, site }: SectionProps) {
  const { company, content } = site;
  const groups = content.menu.filter((g) => g.items.length);
  if (!groups.length) return null;

  return (
    <SectionShell id="menu" tone="surface" label="Cardápio">
      <Container>
        <SectionHeading
          eyebrow={String(data.eyebrow || 'Cardápio')}
          title={String(data.title || 'Nosso cardápio')}
          description={String(data.description || '')}
        />

        <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {groups.map((group) => (
            <section key={group.id}>
              <h3 className="flex items-center gap-4 font-site-heading text-xl">
                <span>{group.title}</span>
                <span className="h-px flex-1 bg-site-border" aria-hidden="true" />
              </h3>
              <ul className="mt-6 flex flex-col gap-5">
                {group.items.map((item) => (
                  <li key={item.id}>
                    <div className="flex items-baseline gap-3">
                      <h4 className="font-medium">{item.name}</h4>
                      <span
                        className="h-px flex-1 translate-y-[-2px] border-b border-dotted border-site-border"
                        aria-hidden="true"
                      />
                      {item.price ? (
                        <span className="shrink-0 font-site-heading font-semibold text-site-primary">
                          {item.price}
                        </span>
                      ) : null}
                    </div>
                    {item.description ? (
                      <p className="mt-1 max-w-md text-sm leading-relaxed text-site-muted">
                        {item.description}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center gap-4">
          {data.ctaLabel ? (
            <Cta
              company={company}
              action={String(data.ctaAction || 'whatsapp')}
              label={String(data.ctaLabel)}
              icon="message"
            />
          ) : null}
          {data.note ? (
            <p className="text-xs text-site-muted">{String(data.note)}</p>
          ) : null}
        </div>
      </Container>
    </SectionShell>
  );
}
