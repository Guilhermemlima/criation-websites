import type { SectionMeta, SectionProps } from '../../types';
import { Container, Media, Pill } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';
import { Icon } from '../../ui/Icon';

export const meta: SectionMeta = {
  id: 'hero-clinic-01',
  name: 'Hero Clínica — Confiança',
  type: 'hero',
  style: 'Fundo suave, cartão de agendamento flutuante e selos de confiança',
  segments: ['clinic', 'services'],
  collections: ['stats'],
  fields: [
    { key: 'pill', label: 'Selo', type: 'text', placeholder: 'Atendimento humanizado' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
    { key: 'primaryLabel', label: 'Botao principal', type: 'text' },
    { key: 'primaryAction', label: 'Ação do botao principal', type: 'select', options: CTA_OPTIONS },
    { key: 'secondaryLabel', label: 'Botao secundario', type: 'text' },
    { key: 'secondaryAction', label: 'Ação do botao secundario', type: 'select', options: CTA_OPTIONS },
    { key: 'image', label: 'Imagem', type: 'image' },
    { key: 'cardTitle', label: 'Título do cartão', type: 'text', placeholder: 'Agende sua consulta' },
    { key: 'cardText', label: 'Texto do cartão', type: 'text' },
  ],
  defaults: {
    pill: '',
    title: '',
    subtitle: '',
    primaryLabel: 'Agendar consulta',
    primaryAction: 'whatsapp',
    secondaryLabel: 'Especialidades',
    secondaryAction: 'offers',
    image: '',
    cardTitle: 'Agende sua consulta',
    cardText: 'Retorno rápido pelo WhatsApp',
  },
};

export function Component({ data, site }: SectionProps) {
  const { company, content } = site;
  const stats = content.stats.slice(0, 3);

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(160deg, var(--k-primary-soft) 0%, var(--k-bg) 55%, var(--k-accent-soft) 100%)',
        }}
        aria-hidden="true"
      />
      <Container className="relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="flex flex-col items-start gap-6">
          {data.pill ? (
            <Pill className="k-rise">
              <Icon name="shieldCheck" className="h-3.5 w-3.5" />
              {String(data.pill)}
            </Pill>
          ) : null}
          <h1 className="k-title-lg k-rise k-rise-1">
            {String(data.title || company.name)}
          </h1>
          {data.subtitle ? (
            <p className="k-lead k-rise k-rise-2 max-w-xl">{String(data.subtitle)}</p>
          ) : null}
          <div className="k-rise k-rise-3 flex flex-col gap-3 sm:flex-row">
            <Cta
              company={company}
              action={String(data.primaryAction || 'whatsapp')}
              label={String(data.primaryLabel || '')}
              icon="calendar"
            />
            <Cta
              company={company}
              action={String(data.secondaryAction || 'offers')}
              label={String(data.secondaryLabel || '')}
              variant="outline"
            />
          </div>

          {stats.length ? (
            <dl className="mt-3 flex flex-wrap gap-x-10 gap-y-4">
              {stats.map((stat) => (
                <div key={stat.id}>
                  <dd className="font-site-heading text-2xl font-bold text-site-primary">
                    {stat.value}
                  </dd>
                  <dt className="text-xs text-site-muted">{stat.label}</dt>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <div className="relative">
          <Media
            src={String(data.image || '')}
            alt={`Equipe da ${company.name}`}
            ratio="4/4"
            rounded="lg"
            priority
            icon="stethoscope"
            className="shadow-site-lg"
          />
          {data.cardTitle ? (
            <div className="k-card absolute right-4 -bottom-6 w-[min(20rem,85%)] p-5 sm:right-6">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-site-primary text-site-primary-fg">
                  <Icon name="calendar" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-site-heading text-sm font-semibold">
                    {String(data.cardTitle)}
                  </p>
                  {data.cardText ? (
                    <p className="mt-1 text-xs leading-relaxed text-site-muted">
                      {String(data.cardText)}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </Container>
      <div className="h-8" />
    </section>
  );
}
