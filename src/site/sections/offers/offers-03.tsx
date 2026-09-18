import type { SectionMeta, SectionProps } from '../../types';
import { Container, SectionHeading, SectionShell } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'offers-03',
  name: 'Serviços — Lista Compacta',
  type: 'offers',
  style: 'Lista densa em duas colunas, boa para muitos itens',
  segments: 'all',
  collections: ['offers'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'showPrice', label: 'Mostrar preço', type: 'boolean' },
    { key: 'ctaLabel', label: 'Botao final', type: 'text' },
    { key: 'ctaAction', label: 'Ação do botao', type: 'select', options: CTA_OPTIONS },
  ],
  defaults: {
    eyebrow: '',
    title: '',
    description: '',
    showPrice: true,
    ctaLabel: 'Pedir orçamento',
    ctaAction: 'whatsapp',
  },
};

export function Component({ data, site, runtime }: SectionProps) {
  const { company, content } = site;
  const items = content.offers;
  if (!items.length) return null;

  return (
    <SectionShell id="offers" tone="surface" label={runtime.segment.offerLabel}>
      <Container>
        <SectionHeading
          align="left"
          eyebrow={String(data.eyebrow || runtime.segment.offerLabel)}
          title={String(data.title || 'Tudo o que fazemos')}
          description={String(data.description || '')}
        />

        <ul className="mt-12 grid gap-x-12 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-4 border-b border-site-border py-5"
            >
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-site-bg text-site-primary shadow-site">
                <Icon name={item.icon} className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-site-heading text-base">{item.title}</h3>
                  {data.showPrice !== false && item.price ? (
                    <span className="shrink-0 text-sm font-semibold text-site-primary">
                      {item.price}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-site-muted">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {data.ctaLabel ? (
          <div className="mt-11 flex justify-center">
            <Cta
              company={company}
              action={String(data.ctaAction || 'whatsapp')}
              label={String(data.ctaLabel)}
              icon="message"
            />
          </div>
        ) : null}
      </Container>
    </SectionShell>
  );
}
