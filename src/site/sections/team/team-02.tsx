import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, SectionHeading, SectionShell } from '../../ui/primitives';

export const meta: SectionMeta = {
  id: 'team-02',
  name: 'Equipe — Retratos',
  type: 'team',
  style: 'Fotos verticais grandes com legenda sobreposta',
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
    <SectionShell id="team" label="Equipe">
      <Container>
        <SectionHeading
          align="left"
          eyebrow={String(data.eyebrow || 'Equipe')}
          title={String(data.title || 'Profissionais que assinam o trabalho')}
          description={String(data.description || '')}
        />

        {/* Flex com quebra em vez de grid: a última linha fica centralizada quando não fecha. */}
        <div className="mt-12 flex flex-wrap justify-center gap-5">
          {team.map((member) => (
            <article
              key={member.id}
              className="group relative w-full overflow-hidden rounded-site-lg sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)]"
            >
              <Media
                src={member.photo}
                alt={member.name}
                ratio="3/4"
                rounded="none"
                zoom
                icon="users"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0,0,0,.82), rgba(0,0,0,.25) 55%, transparent)',
                }}
              >
                <h3 className="font-site-heading text-base text-white">{member.name}</h3>
                {member.role ? (
                  <p className="mt-0.5 text-xs text-white/75">{member.role}</p>
                ) : null}
                {member.bio ? (
                  <p className="mt-2 max-h-0 overflow-hidden text-xs leading-relaxed text-white/80 opacity-0 transition-all duration-300 group-hover:max-h-24 group-hover:opacity-100">
                    {member.bio}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
