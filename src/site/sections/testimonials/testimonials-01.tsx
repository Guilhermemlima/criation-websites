import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, SectionHeading, SectionShell, Stars } from '../../ui/primitives';

export const meta: SectionMeta = {
  id: 'testimonials-01',
  name: 'Depoimentos — Cartões',
  type: 'testimonials',
  style: 'Três cartões com estrelas, foto e nome do cliente',
  segments: 'all',
  collections: ['testimonials'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
  ],
  defaults: {
    eyebrow: 'Depoimentos',
    title: '',
    description: '',
  },
};

export function Component({ data, site }: SectionProps) {
  const items = site.content.testimonials;
  if (!items.length) return null;

  return (
    <SectionShell id="testimonials" label="Depoimentos">
      <Container>
        <SectionHeading
          eyebrow={String(data.eyebrow || 'Depoimentos')}
          title={String(data.title || 'O que dizem sobre nos')}
          description={String(data.description || '')}
        />

        {/* Flex com quebra em vez de grid: a última linha fica centralizada quando não fecha. */}
        <div className="mt-12 flex flex-wrap justify-center gap-5">
          {items.map((item) => (
            <figure
              key={item.id}
              className="k-card flex w-full flex-col p-7 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <Stars rating={item.rating} />
              <blockquote className="mt-4 flex-1 text-sm leading-[1.75] text-site-muted">
                {item.text}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-site-border pt-5">
                <Media
                  src={item.photo}
                  alt={item.name}
                  ratio="1/1"
                  rounded="full"
                  icon="users"
                  className="w-11 shrink-0"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{item.name}</p>
                  {item.role ? (
                    <p className="truncate text-xs text-site-muted">{item.role}</p>
                  ) : null}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
