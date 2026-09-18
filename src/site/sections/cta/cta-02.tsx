import type { SectionMeta, SectionProps } from '../../types';
import { Container } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'cta-02',
  name: 'Chamada — Imagem de Fundo',
  type: 'cta',
  style: 'Bloco com foto de fundo, sobreposicao escura e destaque central',
  segments: 'all',
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'primaryLabel', label: 'Botao principal', type: 'text' },
    { key: 'primaryAction', label: 'Ação do botao principal', type: 'select', options: CTA_OPTIONS },
    { key: 'secondaryLabel', label: 'Botao secundario', type: 'text' },
    { key: 'secondaryAction', label: 'Ação do botao secundario', type: 'select', options: CTA_OPTIONS },
    { key: 'image', label: 'Imagem de fundo', type: 'image' },
    { key: 'note', label: 'Aviso abaixo dos botoes', type: 'text' },
  ],
  defaults: {
    eyebrow: '',
    title: '',
    description: '',
    primaryLabel: 'Reservar agora',
    primaryAction: 'whatsapp',
    secondaryLabel: 'Como chegar',
    secondaryAction: 'map',
    image: '',
    note: '',
  },
};

export function Component({ data, site }: SectionProps) {
  const { company } = site;

  return (
    <section className="relative isolate overflow-hidden" aria-label="Chamada para ação">
      {data.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={String(data.image)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(120deg, var(--k-primary), color-mix(in srgb, var(--k-primary) 45%, #000))',
          }}
          aria-hidden="true"
        />
      )}
      <div
        className="absolute inset-0"
        style={{ background: 'var(--k-overlay)' }}
        aria-hidden="true"
      />

      <Container className="relative k-section flex flex-col items-center gap-6 text-center text-white">
        {data.eyebrow ? (
          <span
            className="text-xs font-semibold uppercase"
            style={{ letterSpacing: 'var(--k-eyebrow-tracking)', color: 'var(--k-accent)' }}
          >
            {String(data.eyebrow)}
          </span>
        ) : null}
        <h2 className="k-title max-w-2xl text-white">
          {String(data.title || `Venha conhecer a ${company.name}`)}
        </h2>
        {data.description ? (
          <p className="max-w-xl leading-relaxed text-white/80">
            {String(data.description)}
          </p>
        ) : null}
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Cta
            company={company}
            action={String(data.primaryAction || 'whatsapp')}
            label={String(data.primaryLabel || '')}
            variant="accent"
            icon="message"
          />
          <Cta
            company={company}
            action={String(data.secondaryAction || 'map')}
            label={String(data.secondaryLabel || '')}
            variant="onDark"
          />
        </div>
        {data.note ? (
          <p className="flex items-center gap-2 text-xs text-white/70">
            <Icon name="clock" className="h-3.5 w-3.5" />
            {String(data.note)}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
