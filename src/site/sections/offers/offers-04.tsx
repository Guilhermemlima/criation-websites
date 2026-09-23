import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, SectionHeading, SectionShell } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { whatsappUrl } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'offers-04',
  name: 'Produtos — Vitrine',
  type: 'offers',
  style: 'Grade de produtos com foto, preço e botao de pedido',
  segments: ['store', 'restaurant', 'services', 'music'],
  collections: ['offers'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'itemCtaLabel', label: 'Botao de cada item', type: 'text', placeholder: 'Pedir' },
    { key: 'ctaLabel', label: 'Botao final', type: 'text' },
    { key: 'ctaAction', label: 'Ação do botao final', type: 'select', options: CTA_OPTIONS },
  ],
  defaults: {
    eyebrow: '',
    title: '',
    description: '',
    itemCtaLabel: 'Pedir pelo WhatsApp',
    ctaLabel: '',
    ctaAction: 'whatsapp',
  },
};

export function Component({ data, site, runtime }: SectionProps) {
  const { company, content } = site;
  const items = content.offers;
  if (!items.length) return null;
  const itemCta = String(data.itemCtaLabel || '');

  return (
    <SectionShell id="offers" label={runtime.segment.offerLabel}>
      <Container>
        <SectionHeading
          eyebrow={String(data.eyebrow || runtime.segment.offerLabel)}
          title={String(data.title || 'Nossos destaques')}
          description={String(data.description || '')}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-site-lg border border-site-border bg-site-bg shadow-site transition-shadow duration-300 hover:shadow-site-lg"
            >
              <Media
                src={item.image}
                alt={item.title}
                ratio="4/3"
                rounded="none"
                zoom
                icon="package"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-site-heading text-base">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-site-muted">
                  {item.description}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  {item.price ? (
                    <span className="font-site-heading text-lg font-bold text-site-primary">
                      {item.price}
                    </span>
                  ) : (
                    <span />
                  )}
                  {itemCta && (company.whatsapp || company.phone) ? (
                    <a
                      href={whatsappUrl(company, `Ola! Tenho interesse em: ${item.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-site-btn bg-site-primary px-3.5 py-2 text-xs font-semibold text-site-primary-fg"
                    >
                      <Icon name="message" className="h-3.5 w-3.5" />
                      {itemCta}
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        {data.ctaLabel ? (
          <div className="mt-12 flex justify-center">
            <Cta
              company={company}
              action={String(data.ctaAction || 'whatsapp')}
              label={String(data.ctaLabel)}
              variant="outline"
            />
          </div>
        ) : null}
      </Container>
    </SectionShell>
  );
}
