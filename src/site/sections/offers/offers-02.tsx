import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, SectionHeading, SectionShell } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'offers-02',
  name: 'Serviços — Linhas Alternadas',
  type: 'offers',
  style: 'Cada item em uma linha com imagem alternando de lado',
  segments: 'all',
  collections: ['offers'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'itemCtaLabel', label: 'Botao de cada item', type: 'text', placeholder: 'Quero este serviço' },
    { key: 'itemCtaAction', label: 'Ação do botao', type: 'select', options: CTA_OPTIONS },
    { key: 'showPrice', label: 'Mostrar preço', type: 'boolean' },
  ],
  defaults: {
    eyebrow: '',
    title: '',
    description: '',
    itemCtaLabel: 'Saiba mais',
    itemCtaAction: 'whatsapp',
    showPrice: true,
  },
};

export function Component({ data, site, runtime }: SectionProps) {
  const { company, content } = site;
  const items = content.offers.slice(0, 4);
  if (!items.length) return null;

  return (
    <SectionShell id="offers" label={runtime.segment.offerLabel}>
      <Container>
        <SectionHeading
          align="left"
          eyebrow={String(data.eyebrow || runtime.segment.offerLabel)}
          title={String(data.title || 'Como podemos ajudar')}
          description={String(data.description || '')}
        />

        <div className="mt-14 flex flex-col gap-14 lg:gap-20">
          {items.map((item, index) => (
            <article
              key={item.id}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <Media
                  src={item.image}
                  alt={item.title}
                  ratio="16/10"
                  rounded="lg"
                  zoom
                  icon={item.icon}
                />
              </div>
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <span className="flex items-center gap-3 text-xs font-semibold text-site-muted">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-site-primary-soft text-site-primary">
                    <Icon name={item.icon} className="h-4 w-4" />
                  </span>
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-site-heading text-2xl">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-site-muted">{item.description}</p>
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  {data.itemCtaLabel ? (
                    <Cta
                      company={company}
                      action={String(data.itemCtaAction || 'whatsapp')}
                      label={String(data.itemCtaLabel)}
                      variant="outline"
                      message={`Ola! Tenho interesse em ${item.title}.`}
                    />
                  ) : null}
                  {data.showPrice !== false && item.price ? (
                    <p className="text-sm font-semibold text-site-primary">{item.price}</p>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
