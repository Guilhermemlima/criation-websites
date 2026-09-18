import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, SectionHeading, SectionShell } from '../../ui/primitives';

export const meta: SectionMeta = {
  id: 'team-01',
  name: 'Equipe — Cartões',
  type: 'team',
  style: 'Cartões com foto redonda, nome, função e mini biografia',
  segments: 'all',
  collections: ['team'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
  ],
  defaults: {
    eyebrow: 'Equipe',
    title: '',
    description: '',
  },
};

export function Component({ data, site }: SectionProps) {
  const { content } = site;
  const team = content.team;
  if (!team.length) return null;

  return (
    <SectionShell id="team" tone="surface" label="Equipe">
      <Container>
        <SectionHeading
          eyebrow={String(data.eyebrow || 'Equipe')}
          title={String(data.title || 'Quem vai te atender')}
          description={String(data.description || '')}
        />

        {/* Flex com quebra em vez de grid: a última linha fica centralizada quando não fecha. */}
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          {team.map((member) => (
            <article
              key={member.id}
              className="k-card flex w-full flex-col items-center p-7 text-center sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
            >
              <Media
                src={member.photo}
                alt={member.name}
                ratio="1/1"
                rounded="full"
                icon="users"
                className="w-28"
              />
              <h3 className="mt-5 font-site-heading text-lg">{member.name}</h3>
              {member.role ? (
                <p className="mt-1 text-xs font-semibold tracking-wider text-site-primary uppercase">
                  {member.role}
                </p>
              ) : null}
              {member.bio ? (
                <p className="mt-3 text-sm leading-relaxed text-site-muted">{member.bio}</p>
              ) : null}
            </article>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
