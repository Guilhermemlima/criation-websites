import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, Pill } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'hero-01',
  name: 'Hero Centralizado',
  type: 'hero',
  style: 'Título grande centralizado, dois botoes e imagem larga abaixo',
  segments: 'all',
  collections: ['stats'],
  fields: [
    { key: 'pill', label: 'Selo (opcional)', type: 'text', placeholder: 'Atendemos em toda a cidade' },
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
    { key: 'primaryLabel', label: 'Botao principal', type: 'text' },
    { key: 'primaryAction', label: 'Ação do botao principal', type: 'select', options: CTA_OPTIONS },
    { key: 'secondaryLabel', label: 'Botao secundario', type: 'text' },
    { key: 'secondaryAction', label: 'Ação do botao secundario', type: 'select', options: CTA_OPTIONS },
    { key: 'image', label: 'Imagem de destaque', type: 'image' },
    { key: 'showStats', label: 'Mostrar números', type: 'boolean' },
  ],
  defaults: {
    pill: '',
    eyebrow: '',
    title: '',
    subtitle: '',
    primaryLabel: 'Fale conosco',
    primaryAction: 'whatsapp',
    secondaryLabel: 'Conhecer',
    secondaryAction: 'offers',
    image: '',
    showStats: true,
  },
};

export function Component({ data, site }: SectionProps) {
  const { company, content } = site;
  const stats = data.showStats !== false ? content.stats.slice(0, 3) : [];

  return (
    <section id="top" className="relative overflow-hidden bg-site-bg pt-14 pb-0 sm:pt-20">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[60%] opacity-[0.55]"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 0%, var(--k-primary-soft), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          {data.pill ? (
            <Pill className="k-rise">
              <Icon name="sparkles" className="h-3.5 w-3.5" />
              {String(data.pill)}
            </Pill>
          ) : null}
          {data.eyebrow ? (
            <span className="k-eyebrow k-rise">{String(data.eyebrow)}</span>
          ) : null}
          <h1 className="k-title-lg k-rise k-rise-1">
            {String(data.title || company.name)}
          </h1>
          {data.subtitle ? (
            <p className="k-lead k-rise k-rise-2 max-w-2xl">{String(data.subtitle)}</p>
          ) : null}
          <div className="k-rise k-rise-3 flex flex-col gap-3 sm:flex-row">
            <Cta
              company={company}
              action={String(data.primaryAction || 'whatsapp')}
              label={String(data.primaryLabel || '')}
              icon="message"
            />
            <Cta
              company={company}
              action={String(data.secondaryAction || 'offers')}
              label={String(data.secondaryLabel || '')}
              variant="outline"
            />
          </div>
        </div>

        <div className="mt-14">
          <Media
            src={String(data.image || '')}
            alt={`Ambiente de ${company.name}`}
            ratio="16/8"
            rounded="lg"
            priority
            className="shadow-site-lg"
            icon="camera"
          />
          {stats.length ? (
            <dl className="k-card relative z-10 mx-auto -mt-10 grid w-[92%] max-w-3xl grid-cols-1 divide-y divide-site-border sm:-mt-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {stats.map((stat) => (
                <div key={stat.id} className="px-6 py-5 text-center">
                  <dt className="order-2 mt-1 text-sm text-site-muted">{stat.label}</dt>
                  <dd className="order-1 font-site-heading text-2xl font-bold text-site-primary">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </Container>
      <div className="h-16 sm:h-24" />
    </section>
  );
}
