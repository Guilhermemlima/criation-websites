import type { SectionMeta, SectionProps } from '../../types';
import { Container } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'hero-corporate-01',
  name: 'Hero Corporativo',
  type: 'hero',
  style: 'Bloco escuro alinhado a esquerda com faixa de indicadores',
  segments: ['corporate', 'services'],
  collections: ['stats', 'features'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
    { key: 'primaryLabel', label: 'Botao principal', type: 'text' },
    { key: 'primaryAction', label: 'Ação do botao principal', type: 'select', options: CTA_OPTIONS },
    { key: 'secondaryLabel', label: 'Botao secundario', type: 'text' },
    { key: 'secondaryAction', label: 'Ação do botao secundario', type: 'select', options: CTA_OPTIONS },
    { key: 'image', label: 'Imagem de fundo', type: 'image' },
  ],
  defaults: {
    eyebrow: '',
    title: '',
    subtitle: '',
    primaryLabel: 'Falar com um especialista',
    primaryAction: 'whatsapp',
    secondaryLabel: 'Nossas soluções',
    secondaryAction: 'offers',
    image: '',
  },
};

export function Component({ data, site }: SectionProps) {
  const { company, content } = site;
  const stats = content.stats.slice(0, 4);

  return (
    <section id="top" className="relative isolate overflow-hidden bg-site-fg">
      {data.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={String(data.image)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          fetchPriority="high"
        />
      ) : null}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, var(--k-fg) 0%, color-mix(in srgb, var(--k-fg) 78%, var(--k-primary)) 100%)',
          opacity: data.image ? 0.86 : 1,
        }}
        aria-hidden="true"
      />

      <Container className="relative pt-20 pb-0 sm:pt-28">
        <div className="max-w-3xl text-site-bg">
          {data.eyebrow ? (
            <span
              className="k-rise mb-5 flex items-center gap-3 text-xs font-semibold uppercase opacity-80"
              style={{ letterSpacing: 'var(--k-eyebrow-tracking)' }}
            >
              <span className="h-px w-8 bg-current" aria-hidden="true" />
              {String(data.eyebrow)}
            </span>
          ) : null}
          <h1 className="k-title-lg k-rise k-rise-1 text-current">
            {String(data.title || company.name)}
          </h1>
          {data.subtitle ? (
            <p className="k-rise k-rise-2 mt-6 max-w-2xl text-base leading-relaxed opacity-75 sm:text-lg">
              {String(data.subtitle)}
            </p>
          ) : null}
          <div className="k-rise k-rise-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <Cta
              company={company}
              action={String(data.primaryAction || 'whatsapp')}
              label={String(data.primaryLabel || '')}
              icon="arrowRight"
            />
            <Cta
              company={company}
              action={String(data.secondaryAction || 'offers')}
              label={String(data.secondaryLabel || '')}
              variant="onDark"
            />
          </div>
        </div>

        {stats.length ? (
          <dl className="mt-16 grid grid-cols-2 border-t border-white/15 text-site-bg sm:mt-20 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="border-b border-white/15 px-1 py-6 sm:border-b-0 lg:border-r lg:last:border-r-0 lg:px-6"
              >
                <dd className="font-site-heading text-2xl font-bold sm:text-3xl">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs opacity-65 sm:text-sm">{stat.label}</dt>
              </div>
            ))}
          </dl>
        ) : (
          <div className="h-16 sm:h-24" />
        )}
        {stats.length ? <div className="h-6 sm:h-10" /> : null}
      </Container>

      <a
        href="#about"
        className="absolute right-6 bottom-6 hidden h-11 w-11 place-items-center rounded-full border border-white/25 text-site-bg lg:grid"
        aria-label="Ir para a próxima seção"
      >
        <Icon name="arrowRight" className="h-4 w-4 rotate-90" />
      </a>
    </section>
  );
}
