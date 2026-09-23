import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, Pill } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'hero-store-01',
  name: 'Hero Loja — Vitrine',
  type: 'hero',
  style: 'Chamada com selo de oferta e vitrine de produtos ao lado',
  segments: ['store', 'restaurant', 'music'],
  collections: ['offers'],
  fields: [
    { key: 'pill', label: 'Selo de destaque', type: 'text', placeholder: 'Novidades da estação' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
    { key: 'primaryLabel', label: 'Botao principal', type: 'text' },
    { key: 'primaryAction', label: 'Ação do botao principal', type: 'select', options: CTA_OPTIONS },
    { key: 'secondaryLabel', label: 'Botao secundario', type: 'text' },
    { key: 'secondaryAction', label: 'Ação do botao secundario', type: 'select', options: CTA_OPTIONS },
    { key: 'note', label: 'Aviso abaixo dos botoes', type: 'text', placeholder: 'Entrega para toda a região' },
  ],
  defaults: {
    pill: '',
    title: '',
    subtitle: '',
    primaryLabel: 'Ver produtos',
    primaryAction: 'offers',
    secondaryLabel: 'Chamar no WhatsApp',
    secondaryAction: 'whatsapp',
    note: '',
  },
};

export function Component({ data, site }: SectionProps) {
  const { company, content } = site;
  const showcase = content.offers.slice(0, 3);

  return (
    <section id="top" className="relative overflow-hidden bg-site-surface">
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div className="flex flex-col items-start gap-6">
          {data.pill ? (
            <Pill tone="accent" className="k-rise">
              <Icon name="tag" className="h-3.5 w-3.5" />
              {String(data.pill)}
            </Pill>
          ) : null}
          <h1 className="k-title-lg k-rise k-rise-1">
            {String(data.title || company.name)}
          </h1>
          {data.subtitle ? (
            <p className="k-lead k-rise k-rise-2 max-w-lg">{String(data.subtitle)}</p>
          ) : null}
          <div className="k-rise k-rise-3 flex flex-col gap-3 sm:flex-row">
            <Cta
              company={company}
              action={String(data.primaryAction || 'offers')}
              label={String(data.primaryLabel || '')}
              icon="shoppingBag"
            />
            <Cta
              company={company}
              action={String(data.secondaryAction || 'whatsapp')}
              label={String(data.secondaryLabel || '')}
              variant="outline"
            />
          </div>
          {data.note ? (
            <p className="flex items-center gap-2 text-sm text-site-muted">
              <Icon name="truck" className="h-4 w-4" />
              {String(data.note)}
            </p>
          ) : null}
        </div>

        {showcase.length ? (
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 sm:col-span-1 sm:row-span-2">
              {/* Estica até a altura dos dois cartões ao lado: nada fica sobrando. */}
              <ShowcaseCard item={showcase[0]} stretch priority />
            </div>
            {showcase.slice(1, 3).map((item) => (
              <div key={item.id} className="col-span-1">
                <ShowcaseCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          <Media
            src=""
            alt={`Produtos de ${company.name}`}
            ratio="4/3"
            rounded="lg"
            icon="shoppingBag"
          />
        )}
      </Container>
    </section>
  );
}

function ShowcaseCard({
  item,
  stretch,
  priority,
}: {
  item: { title: string; price: string; image: string };
  /** Ocupa toda a altura disponível (cartão de destaque, a partir do tablet). */
  stretch?: boolean;
  priority?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-site-lg bg-site-bg shadow-site">
      {stretch ? (
        <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-0 sm:flex-1">
          <Media
            src={item.image}
            alt={item.title}
            ratio="fill"
            rounded="none"
            zoom
            priority={priority}
            icon="package"
            className="absolute inset-0"
          />
        </div>
      ) : (
        <Media
          src={item.image}
          alt={item.title}
          ratio="4/3"
          rounded="none"
          zoom
          priority={priority}
          icon="package"
        />
      )}
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <p className="truncate text-sm font-medium">{item.title}</p>
        {item.price ? (
          <p className="shrink-0 text-sm font-bold text-site-primary">{item.price}</p>
        ) : null}
      </div>
    </article>
  );
}
