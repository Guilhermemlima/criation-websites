import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, SectionShell } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'about-01',
  name: 'Sobre — Imagem e Texto',
  type: 'about',
  style: 'Imagem de um lado, texto e lista de diferenciais do outro',
  segments: 'all',
  collections: ['features'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'text', label: 'Texto', type: 'textarea' },
    { key: 'image', label: 'Imagem', type: 'image' },
    { key: 'imageSide', label: 'Lado da imagem', type: 'select', options: [
      { label: 'Esquerda', value: 'left' },
      { label: 'Direita', value: 'right' },
    ] },
    { key: 'ctaLabel', label: 'Botao (opcional)', type: 'text' },
    { key: 'ctaAction', label: 'Ação do botao', type: 'select', options: CTA_OPTIONS },
    { key: 'showFeatures', label: 'Mostrar diferenciais', type: 'boolean' },
  ],
  defaults: {
    eyebrow: 'Sobre nos',
    title: '',
    text: '',
    image: '',
    imageSide: 'left',
    ctaLabel: '',
    ctaAction: 'whatsapp',
    showFeatures: true,
  },
};

export function Component({ data, site }: SectionProps) {
  const { company, content } = site;
  const features = data.showFeatures !== false ? content.features.slice(0, 4) : [];
  const right = data.imageSide === 'right';

  return (
    <SectionShell id="about" label="Sobre">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className={right ? 'lg:order-2' : ''}>
          <Media
            src={String(data.image || '')}
            alt={`Sobre ${company.name}`}
            ratio="4/3"
            rounded="lg"
            icon="camera"
          />
        </div>

        <div className={right ? 'lg:order-1' : ''}>
          {data.eyebrow ? <span className="k-eyebrow">{String(data.eyebrow)}</span> : null}
          <h2 className="k-title mt-3">
            {String(data.title || `Conheca a ${company.name}`)}
          </h2>
          <p className="k-lead mt-5 whitespace-pre-line">
            {String(data.text || company.description)}
          </p>

          {features.length ? (
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {features.map((feature) => (
                <li key={feature.id} className="flex gap-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-site bg-site-primary-soft text-site-primary">
                    <Icon name={feature.icon} className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-site-muted">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : null}

          {data.ctaLabel ? (
            <Cta
              company={company}
              action={String(data.ctaAction || 'whatsapp')}
              label={String(data.ctaLabel)}
              className="mt-9"
            />
          ) : null}
        </div>
      </Container>
    </SectionShell>
  );
}
