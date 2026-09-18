import type { SectionMeta, SectionProps } from '../../types';
import { Container, SectionHeading, SectionShell } from '../../ui/primitives';
import { Cta } from '../../ui/Cta';
import { CTA_OPTIONS } from '../../lib/links';

export const meta: SectionMeta = {
  id: 'menu-02',
  name: 'Cardápio — Destaques em Cartão',
  type: 'menu',
  style: 'Categorias com atalhos no topo e pratos em cartões',
  segments: ['restaurant'],
  collections: ['menu'],
  fields: [
    { key: 'eyebrow', label: 'Sobretítulo', type: 'text' },
    { key: 'title', label: 'Título', type: 'text' },
    { key: 'description', label: 'Descrição', type: 'textarea' },
    { key: 'ctaLabel', label: 'Botao final', type: 'text' },
    { key: 'ctaAction', label: 'Ação do botao', type: 'select', options: CTA_OPTIONS },
  ],
  defaults: {
    eyebrow: 'Cardápio',
    title: '',
    description: '',
    ctaLabel: 'Reservar mesa',
    ctaAction: 'whatsapp',
  },
};

export function Component({ data, site }: SectionProps) {
  const { company, content } = site;
  const groups = content.menu.filter((g) => g.items.length);
  if (!groups.length) return null;

  return (
    <SectionShell id="menu" label="Cardápio">
      <Container>
        <SectionHeading
          eyebrow={String(data.eyebrow || 'Cardápio')}
          title={String(data.title || 'Seleção da casa')}
          description={String(data.description || '')}
        />

        {groups.length > 1 ? (
          <nav
            className="mt-9 flex flex-wrap justify-center gap-2"
            aria-label="Categorias do cardápio"
          >
            {groups.map((group) => (
              <a
                key={group.id}
                href={`#menu-${group.id}`}
                className="rounded-full border border-site-border px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-colors hover:border-site-primary hover:text-site-primary"
              >
                {group.title}
              </a>
            ))}
          </nav>
        ) : null}

        <div className="mt-12 flex flex-col gap-14">
          {groups.map((group) => (
            <section key={group.id} id={`menu-${group.id}`} className="scroll-mt-24">
              <header className="flex items-center gap-4">
                <h3 className="font-site-heading text-xl">{group.title}</h3>
                <span className="h-px flex-1 bg-site-border" aria-hidden="true" />
              </header>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <article
                    key={item.id}
                    className="k-card flex flex-col p-5 transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="font-site-heading text-base">{item.name}</h4>
                      {item.price ? (
                        <span className="shrink-0 font-semibold text-site-primary">
                          {item.price}
                        </span>
                      ) : null}
                    </div>
                    {item.description ? (
                      <p className="mt-2 text-sm leading-relaxed text-site-muted">
                        {item.description}
                      </p>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        {data.ctaLabel ? (
          <div className="mt-14 flex justify-center">
            <Cta
              company={company}
              action={String(data.ctaAction || 'whatsapp')}
              label={String(data.ctaLabel)}
              variant="accent"
            />
          </div>
        ) : null}
      </Container>
    </SectionShell>
  );
}
