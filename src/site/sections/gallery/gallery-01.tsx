import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, SectionHeading, SectionShell, cx } from '../../ui/primitives';

export const meta: SectionMeta = {
  id: 'gallery-01',
  name: 'Galeria — Mosaico',
  type: 'gallery',
  style: 'Grade assimétrica com a primeira foto em destaque',
  segments: 'all',
  collections: ['gallery'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
  ],
  defaults: {
    eyebrow: 'Galeria',
    title: '',
    description: '',
  },
};

const MAX_IMAGES = 9;

/**
 * Mosaico com linhas de altura fixa. Cada foto recebe um "span" calculado
 * para que toda linha feche — sem buracos no fim, com qualquer quantidade.
 * (As classes precisam ser literais para o Tailwind encontrá-las.)
 */
function spanClasses(index: number, total: number): string {
  // Celular e tablet: 2 colunas. A primeira ocupa 2x2; se sobrar uma sozinha, ela ocupa a linha.
  const mobile =
    index === 0
      ? 'col-span-2 row-span-2'
      : (total - 1) % 2 === 1 && index === total - 1
        ? 'col-span-2'
        : '';

  // Desktop: 4 colunas. A primeira ocupa 2x2 e as 4 seguintes preenchem o lado direito.
  let desktop = '';
  if (total === 1) {
    desktop = 'lg:col-span-4';
  } else if (index === 0) {
    desktop = 'lg:col-span-2 lg:row-span-2';
  } else if (total === 2) {
    desktop = 'lg:col-span-2 lg:row-span-2';
  } else if (total === 3) {
    desktop = 'lg:col-span-2';
  } else if (total === 4) {
    desktop = index === 1 ? 'lg:col-span-2' : 'lg:col-span-1';
  } else if (index <= 4) {
    desktop = 'lg:col-span-1 lg:row-span-1';
  } else {
    // Linhas completas de 4 depois do bloco inicial; a última linha se estica.
    const rest = total - 5;
    const lastRowCount = rest % 4 || 4;
    const firstOfLastRow = total - lastRowCount;
    if (index >= firstOfLastRow) {
      const position = index - firstOfLastRow;
      if (lastRowCount === 1) desktop = 'lg:col-span-4';
      else if (lastRowCount === 2) desktop = 'lg:col-span-2';
      else if (lastRowCount === 3) desktop = position === 0 ? 'lg:col-span-2' : 'lg:col-span-1';
      else desktop = 'lg:col-span-1';
    } else {
      desktop = 'lg:col-span-1';
    }
  }

  return cx(mobile, desktop);
}

export function Component({ data, site }: SectionProps) {
  const images = site.content.gallery.slice(0, MAX_IMAGES);
  if (!images.length) return null;

  return (
    <SectionShell id="gallery" label="Galeria">
      <Container>
        <SectionHeading
          eyebrow={String(data.eyebrow || 'Galeria')}
          title={String(data.title || 'Nosso espaço')}
          description={String(data.description || '')}
        />

        <div className="mt-12 grid auto-rows-[8.5rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 lg:auto-rows-[12.5rem] lg:grid-cols-4">
          {images.map((image, index) => (
            <div key={image.id} className={spanClasses(index, images.length)}>
              <Media
                src={image.src}
                alt={image.alt}
                ratio="fill"
                zoom
                icon="camera"
                priority={false}
              />
            </div>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
