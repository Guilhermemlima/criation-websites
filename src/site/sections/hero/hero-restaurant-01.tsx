import type { SectionMeta, SectionProps } from '../../types';
import { Container } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'hero-restaurant-01',
  name: 'Hero Restaurante — Imagem Cheia',
  type: 'hero',
  style: 'Foto em tela cheia com sobreposicao escura e reserva em destaque',
  segments: ['restaurant'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text', placeholder: 'Cozinha italiana' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
    { key: 'primaryLabel', label: 'Botao principal', type: 'text' },
    { key: 'primaryAction', label: 'Ação do botao principal', type: 'select', options: CTA_OPTIONS },
    { key: 'secondaryLabel', label: 'Botao secundario', type: 'text' },
    { key: 'secondaryAction', label: 'Ação do botao secundario', type: 'select', options: CTA_OPTIONS },
    { key: 'image', label: 'Imagem de fundo', type: 'image' },
    { key: 'showHours', label: 'Mostrar horário', type: 'boolean' },
  ],
  defaults: {
    eyebrow: '',
    title: '',
    subtitle: '',
    primaryLabel: 'Reservar mesa',
    primaryAction: 'whatsapp',
    secondaryLabel: 'Ver cardápio',
    secondaryAction: 'menu',
    image: '',
    showHours: true,
  },
};

export function Component({ data, site }: SectionProps) {
  const { company } = site;
  const hours = data.showHours !== false ? company.hours.slice(0, 2) : [];

  return (
    <section
      id="top"
      className="relative flex min-h-[86svh] items-end overflow-hidden bg-site-fg"
    >
      {data.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={String(data.image)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(140deg, var(--k-primary) 0%, color-mix(in srgb, var(--k-primary) 55%, #000) 55%, #000 100%)',
          }}
          aria-hidden="true"
        />
      )}

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,.88) 0%, rgba(0,0,0,.55) 45%, rgba(0,0,0,.25) 100%)',
        }}
        aria-hidden="true"
      />

      <Container className="relative w-full pt-28 pb-16 text-white sm:pb-20">
        <div className="max-w-2xl">
          {data.eyebrow ? (
            <span
              className="k-rise mb-5 block text-xs font-semibold uppercase"
              style={{ letterSpacing: 'var(--k-eyebrow-tracking)', color: 'var(--k-accent)' }}
            >
              {String(data.eyebrow)}
            </span>
          ) : null}
          <h1 className="k-title-lg k-rise k-rise-1 text-white">
            {String(data.title || company.name)}
          </h1>
          {data.subtitle ? (
            <p className="k-rise k-rise-2 mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {String(data.subtitle)}
            </p>
          ) : null}

          <div className="k-rise k-rise-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <Cta
              company={company}
              action={String(data.primaryAction || 'whatsapp')}
              label={String(data.primaryLabel || '')}
              variant="accent"
              icon="calendar"
            />
            <Cta
              company={company}
              action={String(data.secondaryAction || 'menu')}
              label={String(data.secondaryLabel || '')}
              variant="onDark"
            />
          </div>

          {hours.length ? (
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-white/20 pt-6 text-sm text-white/80">
              {hours.map((h) => (
                <div key={h.id} className="flex items-center gap-2.5">
                  <Icon name="clock" className="h-4 w-4 shrink-0 opacity-70" />
                  <dt className="font-medium text-white">{h.label}</dt>
                  <dd>{h.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
