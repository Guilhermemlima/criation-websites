import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, SectionShell, Stars } from '../../ui/primitives';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'testimonials-02',
  name: 'Depoimentos — Citação Grande',
  type: 'testimonials',
  style: 'Um depoimento em destaque com os demais em lista lateral',
  segments: 'all',
  collections: ['testimonials'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
  ],
  defaults: {
    eyebrow: 'Depoimentos',
    title: '',
  },
};

export function Component({ data, site }: SectionProps) {
  const items = site.content.testimonials;
  if (!items.length) return null;
  const [featured, ...rest] = items;

  return (
    <SectionShell id="testimonials" tone="surface" label="Depoimentos">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <figure className="flex flex-col">
            {data.eyebrow ? (
              <span className="k-eyebrow">{String(data.eyebrow)}</span>
            ) : null}
            <Icon name="quote" className="mt-6 h-9 w-9 text-site-accent" />
            <blockquote className="mt-5 font-site-heading text-2xl leading-[1.4] sm:text-[1.75rem]">
              {featured.text}
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <Media
                src={featured.photo}
                alt={featured.name}
                ratio="1/1"
                rounded="full"
                icon="users"
                className="w-14 shrink-0"
              />
              <div>
                <p className="font-semibold">{featured.name}</p>
                {featured.role ? (
                  <p className="text-sm text-site-muted">{featured.role}</p>
                ) : null}
                <Stars rating={featured.rating} className="mt-1.5" />
              </div>
            </figcaption>
          </figure>

          {rest.length ? (
            <div className="flex flex-col gap-5">
              {data.title ? (
                <h2 className="k-title text-xl sm:text-2xl">{String(data.title)}</h2>
              ) : null}
              {rest.slice(0, 3).map((item) => (
                <figure key={item.id} className="border-l-2 border-site-border pl-5">
                  <Stars rating={item.rating} />
                  <blockquote className="mt-2.5 text-sm leading-relaxed text-site-muted">
                    {item.text}
                  </blockquote>
                  <figcaption className="mt-2.5 text-xs font-semibold">
                    {item.name}
                    {item.role ? (
                      <span className="font-normal text-site-muted"> — {item.role}</span>
                    ) : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </SectionShell>
  );
}
