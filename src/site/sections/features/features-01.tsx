import type { SectionMeta, SectionProps } from '../../types';
import { Container, SectionHeading, SectionShell } from '../../ui/primitives';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'features-01',
  name: 'Diferenciais — Faixa',
  type: 'features',
  style: 'Faixa horizontal com icones, sem cartões',
  segments: 'all',
  collections: ['features'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'compact', label: 'Modo compacto (sem título)', type: 'boolean' },
  ],
  defaults: {
    eyebrow: '',
    title: '',
    description: '',
    compact: false,
  },
};

export function Component({ data, site }: SectionProps) {
  const { content } = site;
  const features = content.features;
  if (!features.length) return null;
  const compact = data.compact === true;

  return (
    <SectionShell id="features" size={compact ? 'sm' : 'default'} label="Diferenciais">
      <Container>
        {!compact ? (
          <SectionHeading
            eyebrow={String(data.eyebrow || '')}
            title={String(data.title || '')}
            description={String(data.description || '')}
          />
        ) : null}

        <div
          className={`grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4 ${
            compact ? '' : 'mt-12'
          }`}
        >
          {features.map((feature) => (
            <div key={feature.id} className="flex flex-col gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-site bg-site-accent-soft text-site-fg">
                <Icon name={feature.icon} className="h-5 w-5" />
              </span>
              <h3 className="font-site-heading text-base">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-site-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
