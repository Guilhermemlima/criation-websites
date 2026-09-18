import type { SectionMeta, SectionProps } from '../../types';
import { Container, SectionHeading, SectionShell } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'offers-01',
  name: 'Serviços — Cartões com Ícone',
  type: 'offers',
  style: 'Grade de cartões com ícone, título e descrição',
  segments: 'all',
  collections: ['offers'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'showPrice', label: 'Mostrar preço', type: 'boolean' },
    { key: 'ctaLabel', label: 'Botao final (opcional)', type: 'text' },
    { key: 'ctaAction', label: 'Ação do botao', type: 'select', options: CTA_OPTIONS },
  ],
  defaults: {
    eyebrow: '',
    title: '',
    description: '',
    showPrice: false,
    ctaLabel: '',
    ctaAction: 'whatsapp',
  },
};

export function Component({ data, site, runtime }: SectionProps) {
  const { company, content } = site;
  const items = content.offers;
  if (!items.length) return null;
  const showPrice = data.showPrice === true;

  return (
    <SectionShell id="offers" tone="surface" label={runtime.segment.offerLabel}>
      <Container>
        <SectionHeading
          eyebrow={String(data.eyebrow || runtime.segment.offerLabel)}
          title={String(data.title || `O que a ${company.name} oferece`)}
          description={String(data.description || '')}
        />

        {/* Flex com quebra em vez de grid: a última linha fica centralizada quando não fecha. */}
        <div className="mt-12 flex flex-wrap justify-center gap-5">
          {items.map((item) => (
            <article
              key={item.id}
              className="k-card group flex w-full flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-site-lg sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-site bg-site-primary-soft text-site-primary transition-colors duration-300 group-hover:bg-site-primary group-hover:text-site-primary-fg">
                <Icon name={item.icon} className="h-5.5 w-5.5" />
              </span>
              <h3 className="mt-5 font-site-heading text-lg">{item.title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-site-muted">
                {item.description}
              </p>
              {showPrice && item.price ? (
                <p className="mt-5 border-t border-site-border pt-4 text-sm font-semibold text-site-primary">
                  {item.price}
                </p>
              ) : null}
            </article>
          ))}
        </div>

        {data.ctaLabel ? (
          <div className="mt-12 flex justify-center">
            <Cta
              company={company}
              action={String(data.ctaAction || 'whatsapp')}
              label={String(data.ctaLabel)}
            />
          </div>
        ) : null}
      </Container>
    </SectionShell>
  );
}
