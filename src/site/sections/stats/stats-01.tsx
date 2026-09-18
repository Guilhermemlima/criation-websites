import type { SectionMeta, SectionProps } from '../../types';
import { Container, SectionShell } from '../../ui/primitives';

export const meta: SectionMeta = {
  id: 'stats-01',
  name: 'Números — Faixa Colorida',
  type: 'stats',
  style: 'Faixa na cor primaria com os principais números',
  segments: 'all',
  collections: ['stats'],
  fields: [
    { key: 'title', label: 'Título (opcional)', type: 'text' },
  ],
  defaults: {
    title: '',
  },
};

export function Component({ data, site }: SectionProps) {
  const stats = site.content.stats;
  if (!stats.length) return null;

  return (
    <SectionShell tone="primary" size="sm" label="Números">
      <Container>
        {data.title ? (
          <h2 className="mb-10 text-center font-site-heading text-xl opacity-90">
            {String(data.title)}
          </h2>
        ) : null}
        <dl className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id}>
              <dd className="font-site-heading text-3xl font-bold sm:text-4xl">
                {stat.value}
              </dd>
              <dt className="mt-2 text-sm opacity-80">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </SectionShell>
  );
}
