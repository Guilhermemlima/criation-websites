import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, SectionHeading, SectionShell } from '../../ui/primitives';

export const meta: SectionMeta = {
  id: 'gallery-02',
  name: 'Galeria — Faixa Deslizante',
  type: 'gallery',
  style: 'Faixa horizontal com rolagem por arraste, ocupa a tela toda',
  segments: 'all',
  collections: ['gallery'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'hint', label: 'Dica de navegacao', type: 'text', placeholder: 'Arraste para o lado' },
  ],
  defaults: {
    eyebrow: 'Galeria',
    title: '',
    description: '',
    hint: 'Arraste para ver mais',
  },
};

export function Component({ data, site }: SectionProps) {
  const { content } = site;
  const images = content.gallery;
  if (!images.length) return null;

  return (
    <SectionShell id="gallery" tone="surface" label="Galeria">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow={String(data.eyebrow || 'Galeria')}
            title={String(data.title || 'Um pouco do nosso dia a dia')}
            description={String(data.description || '')}
          />
          {data.hint ? (
            <p className="text-xs tracking-wider text-site-muted uppercase">
              {String(data.hint)}
            </p>
          ) : null}
        </div>
      </Container>

      <div
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:px-8"
        style={{ scrollbarWidth: 'thin' }}
      >
        {images.map((image) => (
          <div
            key={image.id}
            className="w-[76vw] shrink-0 snap-start sm:w-[42vw] lg:w-[28vw]"
          >
            <Media
              src={image.src}
              alt={image.alt}
              ratio="3/4"
              rounded="lg"
              zoom
              icon="camera"
            />
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
