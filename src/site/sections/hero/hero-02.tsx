import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, Pill } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'hero-02',
  name: 'Hero Dividido',
  type: 'hero',
  style: 'Texto a esquerda e imagem a direita, com lista de garantias',
  segments: 'all',
  collections: ['features', 'stats'],
  fields: [
    { key: 'pill', label: 'Selo (opcional)', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
    { key: 'bullets', label: 'Garantias (separe por |)', type: 'text', help: 'Ex: Orçamento gratis | Atendimento no mesmo dia' },
    { key: 'primaryLabel', label: 'Botao principal', type: 'text' },
    { key: 'primaryAction', label: 'Ação do botao principal', type: 'select', options: CTA_OPTIONS },
    { key: 'secondaryLabel', label: 'Botao secundario', type: 'text' },
    { key: 'secondaryAction', label: 'Ação do botao secundario', type: 'select', options: CTA_OPTIONS },
    { key: 'image', label: 'Imagem', type: 'image' },
  ],
  defaults: {
    pill: '',
    title: '',
    subtitle: '',
    bullets: '',
    primaryLabel: 'Solicitar orçamento',
    primaryAction: 'whatsapp',
    secondaryLabel: 'Ver serviços',
    secondaryAction: 'offers',
    image: '',
  },
};

export function Component({ data, site }: SectionProps) {
  const { company, content } = site;
  const bullets = String(data.bullets || '')
    .split('|')
    .map((b) => b.trim())
    .filter(Boolean);
  const stats = content.stats.slice(0, 3);

  return (
    <section id="top" className="relative overflow-hidden bg-site-bg">
      <div
        className="pointer-events-none absolute top-0 right-0 h-full w-1/2 opacity-60"
        style={{
          background:
            'radial-gradient(70% 70% at 80% 20%, var(--k-primary-soft), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        <div className="flex flex-col items-start gap-6">
          {data.pill ? (
            <Pill className="k-rise">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-site-primary" />
              {String(data.pill)}
            </Pill>
          ) : null}
          <h1 className="k-title-lg k-rise k-rise-1">
            {String(data.title || company.name)}
          </h1>
          {data.subtitle ? (
            <p className="k-lead k-rise k-rise-2 max-w-xl">{String(data.subtitle)}</p>
          ) : null}

          {bullets.length ? (
            <ul className="k-rise k-rise-2 flex flex-col gap-2.5">
              {bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm font-medium">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-site-primary-soft">
                    <Icon name="check" className="h-3 w-3 text-site-primary" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="k-rise k-rise-3 flex flex-col gap-3 sm:flex-row">
            <Cta
              company={company}
              action={String(data.primaryAction || 'whatsapp')}
              label={String(data.primaryLabel || '')}
              icon="message"
            />
            <Cta
              company={company}
              action={String(data.secondaryAction || 'offers')}
              label={String(data.secondaryLabel || '')}
              variant="outline"
            />
          </div>

          {stats.length ? (
            <dl className="mt-2 grid w-full grid-cols-3 gap-6 border-t border-site-border pt-6">
              {stats.map((stat) => (
                <div key={stat.id}>
                  <dd className="font-site-heading text-xl font-bold">{stat.value}</dd>
                  <dt className="mt-0.5 text-xs text-site-muted">{stat.label}</dt>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <div className="relative">
          <Media
            src={String(data.image || '')}
            alt={`Equipe de ${company.name}`}
            ratio="4/5"
            rounded="lg"
            priority
            className="shadow-site-lg"
            icon="users"
          />
          <div
            className="absolute -bottom-5 -left-5 hidden h-24 w-24 rounded-site-lg sm:block"
            style={{ backgroundColor: 'var(--k-accent)' }}
            aria-hidden="true"
          />
        </div>
      </Container>
    </section>
  );
}
