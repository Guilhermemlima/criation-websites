import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';

export const meta: SectionMeta = {
  id: 'hero-restaurant-02',
  name: 'Hero Restaurante — Editorial',
  type: 'hero',
  style: 'Painel escuro com tipografia serifada e duas fotos em coluna',
  segments: ['restaurant', 'store'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
    { key: 'signature', label: 'Assinatura (opcional)', type: 'text', placeholder: 'Desde 1998' },
    { key: 'primaryLabel', label: 'Botao principal', type: 'text' },
    { key: 'primaryAction', label: 'Ação do botao principal', type: 'select', options: CTA_OPTIONS },
    { key: 'secondaryLabel', label: 'Botao secundario', type: 'text' },
    { key: 'secondaryAction', label: 'Ação do botao secundario', type: 'select', options: CTA_OPTIONS },
    { key: 'image', label: 'Imagem principal', type: 'image' },
    { key: 'imageSecondary', label: 'Imagem secundaria', type: 'image' },
  ],
  defaults: {
    eyebrow: '',
    title: '',
    subtitle: '',
    signature: '',
    primaryLabel: 'Reservar mesa',
    primaryAction: 'whatsapp',
    secondaryLabel: 'Cardápio',
    secondaryAction: 'menu',
    image: '',
    imageSecondary: '',
  },
};

export function Component({ data, site }: SectionProps) {
  const { company } = site;

  return (
    <section id="top" className="relative overflow-hidden bg-site-fg text-site-bg">
      <Container className="grid items-center gap-12 py-20 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:py-28">
        <div className="max-w-xl">
          {data.eyebrow ? (
            <span
              className="k-rise mb-6 block text-xs font-semibold uppercase"
              style={{ letterSpacing: 'var(--k-eyebrow-tracking)', color: 'var(--k-accent)' }}
            >
              {String(data.eyebrow)}
            </span>
          ) : null}

          <h1 className="k-title-lg k-rise k-rise-1 text-current">
            {String(data.title || company.name)}
          </h1>

          <div
            className="k-rise k-rise-1 my-7 h-px w-20"
            style={{ backgroundColor: 'var(--k-accent)' }}
            aria-hidden="true"
          />

          {data.subtitle ? (
            <p className="k-rise k-rise-2 text-base leading-[1.8] opacity-75 sm:text-lg">
              {String(data.subtitle)}
            </p>
          ) : null}

          {data.signature ? (
            <p
              className="k-rise k-rise-2 mt-6 text-sm uppercase opacity-55"
              style={{ letterSpacing: 'var(--k-eyebrow-tracking)' }}
            >
              {String(data.signature)}
            </p>
          ) : null}

          <div className="k-rise k-rise-3 mt-10 flex flex-col gap-3 sm:flex-row">
            <Cta
              company={company}
              action={String(data.primaryAction || 'whatsapp')}
              label={String(data.primaryLabel || '')}
              variant="accent"
            />
            <Cta
              company={company}
              action={String(data.secondaryAction || 'menu')}
              label={String(data.secondaryLabel || '')}
              variant="onDark"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          <Media
            src={String(data.image || '')}
            alt={`Pratos de ${company.name}`}
            ratio="3/4"
            rounded="none"
            priority
            zoom
            icon="utensils"
            className="mt-10"
          />
          <Media
            src={String(data.imageSecondary || '')}
            alt={`Ambiente de ${company.name}`}
            ratio="3/4"
            rounded="none"
            zoom
            icon="wine"
            className="mb-10"
          />
        </div>
      </Container>
    </section>
  );
}
