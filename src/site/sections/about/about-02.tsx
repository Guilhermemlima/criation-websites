import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, SectionShell } from '../../ui/primitives';

export const meta: SectionMeta = {
  id: 'about-02',
  name: 'Sobre — Editorial',
  type: 'about',
  style: 'Título grande a esquerda, texto em duas colunas e foto larga',
  segments: 'all',
  collections: ['stats'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'text', label: 'Primeiro paragrafo', type: 'textarea' },
    { key: 'textSecondary', label: 'Segundo paragrafo', type: 'textarea' },
    { key: 'quote', label: 'Frase de assinatura', type: 'text' },
    { key: 'quoteAuthor', label: 'Autor da frase', type: 'text' },
    { key: 'image', label: 'Imagem larga', type: 'image' },
    { key: 'showStats', label: 'Mostrar números', type: 'boolean' },
  ],
  defaults: {
    eyebrow: 'Nossa história',
    title: '',
    text: '',
    textSecondary: '',
    quote: '',
    quoteAuthor: '',
    image: '',
    showStats: true,
  },
};

export function Component({ data, site }: SectionProps) {
  const { company, content } = site;
  const stats = data.showStats !== false ? content.stats.slice(0, 4) : [];

  return (
    <SectionShell id="about" tone="surface" label="Sobre">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
          <div>
            {data.eyebrow ? <span className="k-eyebrow">{String(data.eyebrow)}</span> : null}
            <h2 className="k-title mt-3">
              {String(data.title || `A ${company.name}`)}
            </h2>
            <div className="k-rule mt-6" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-5">
            <p className="text-base leading-[1.85] whitespace-pre-line">
              {String(data.text || company.description)}
            </p>
            {data.textSecondary ? (
              <p className="text-base leading-[1.85] whitespace-pre-line text-site-muted">
                {String(data.textSecondary)}
              </p>
            ) : null}
            {data.quote ? (
              <blockquote className="mt-2 border-l-2 border-site-accent pl-5">
                <p className="font-site-heading text-lg leading-snug">
                  {String(data.quote)}
                </p>
                {data.quoteAuthor ? (
                  <footer className="mt-2 text-xs tracking-wider text-site-muted uppercase">
                    {String(data.quoteAuthor)}
                  </footer>
                ) : null}
              </blockquote>
            ) : null}
          </div>
        </div>

        <div className="mt-14">
          <Media
            src={String(data.image || '')}
            alt={`Espaço da ${company.name}`}
            ratio="21/9"
            rounded="lg"
            icon="camera"
          />
        </div>

        {stats.length ? (
          <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-site-border pt-10 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.id}>
                <dd className="font-site-heading text-3xl font-bold text-site-primary">
                  {stat.value}
                </dd>
                <dt className="mt-1.5 text-sm text-site-muted">{stat.label}</dt>
              </div>
            ))}
          </dl>
        ) : null}
      </Container>
    </SectionShell>
  );
}
