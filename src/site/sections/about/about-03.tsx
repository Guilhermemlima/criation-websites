import type { SectionMeta, SectionProps } from '../../types';
import { Container, SectionHeading, SectionShell } from '../../ui/primitives';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'about-03',
  name: 'Sobre — Pilares',
  type: 'about',
  style: 'Texto central curto com três pilares em destaque',
  segments: 'all',
  collections: ['features'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'text', label: 'Texto', type: 'textarea' },
  ],
  defaults: {
    eyebrow: 'Quem somos',
    title: '',
    text: '',
  },
};

export function Component({ data, site }: SectionProps) {
  const { company, content } = site;
  const pillars = content.features.slice(0, 3);

  return (
    <SectionShell id="about" label="Sobre">
      <Container>
        <SectionHeading
          eyebrow={String(data.eyebrow || '')}
          title={String(data.title || `Sobre a ${company.name}`)}
          description={String(data.text || company.description)}
        />

        {pillars.length ? (
          <div className="mt-14 grid gap-px overflow-hidden rounded-site-lg border border-site-border bg-site-border sm:grid-cols-3">
            {pillars.map((pillar, index) => (
              <article key={pillar.id} className="bg-site-bg p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-site-primary-soft text-site-primary">
                    <Icon name={pillar.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-semibold text-site-muted">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-site-heading text-lg">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-site-muted">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        ) : null}
      </Container>
    </SectionShell>
  );
}
