import { SECTION_LIST } from '@/site/registry/sections';
import { SEGMENTS } from '@/site/registry/segments';
import type { SectionMeta, SectionType } from '@/site/types';
import { Card, PageHeader, SectionLabel } from '@/components/ui/surfaces';

export const metadata = { title: 'Componentes' };

const TYPE_LABELS: Record<SectionType, string> = {
  navbar: 'Navbar',
  hero: 'Hero',
  about: 'Sobre',
  features: 'Diferenciais',
  offers: 'Serviços / Produtos',
  menu: 'Cardápio',
  gallery: 'Galeria',
  team: 'Equipe',
  stats: 'Números',
  testimonials: 'Depoimentos',
  faq: 'Dúvidas',
  cta: 'Chamada',
  contact: 'Contato',
  footer: 'Rodapé',
};

export default function ComponentsPage() {
  const grouped = new Map<SectionType, SectionMeta[]>();
  for (const entry of SECTION_LIST) {
    const list = grouped.get(entry.meta.type) ?? [];
    list.push(entry.meta);
    grouped.set(entry.meta.type, list);
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Biblioteca de componentes"
        description={`${SECTION_LIST.length} componentes registrados. Componentes do mesmo tipo são intercambiáveis: é o que permite o "Trocar design" sem perder conteúdo.`}
      />

      {[...grouped.entries()].map(([type, metas]) => (
        <section key={type} className="flex flex-col gap-3">
          <div className="flex items-baseline gap-2.5">
            <SectionLabel>{TYPE_LABELS[type]}</SectionLabel>
            <span className="text-[0.6875rem] text-ink-faint">
              {metas.length} {metas.length > 1 ? 'variações' : 'variação'}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {metas.map((meta) => (
              <Card key={meta.id} className="flex flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-medium tracking-tight">{meta.name}</h3>
                </div>
                <code className="mt-1 text-[0.6875rem] text-ink-faint">{meta.id}</code>
                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-ink-soft">
                  {meta.style}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-line pt-3">
                  <span className="rounded-md bg-line-soft px-2 py-0.5 text-[0.625rem] text-ink-soft">
                    {meta.fields.length} campos
                  </span>
                  {meta.segments === 'all' ? (
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[0.625rem] text-emerald-700">
                      Todos os segmentos
                    </span>
                  ) : (
                    meta.segments.map((id) => (
                      <span
                        key={id}
                        className="rounded-md px-2 py-0.5 text-[0.625rem] text-white"
                        style={{ backgroundColor: SEGMENTS[id].accent }}
                      >
                        {SEGMENTS[id].name}
                      </span>
                    ))
                  )}
                  {meta.collections?.map((collection) => (
                    <span
                      key={collection}
                      className="rounded-md bg-blue-50 px-2 py-0.5 text-[0.625rem] text-blue-700"
                    >
                      usa {collection}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
