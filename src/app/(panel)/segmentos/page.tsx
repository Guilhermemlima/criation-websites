import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SEGMENT_LIST } from '@/site/registry/segments';
import { getTemplatesBySegment } from '@/site/registry/templates';
import { getSectionsBySegment } from '@/site/registry/sections';
import { getContentPack } from '@/lib/content/packs';
import { Card, PageHeader } from '@/components/ui/surfaces';
import { Icon } from '@/site/ui/Icon';

export const metadata = { title: 'Segmentos' };

export default function SegmentsPage() {
  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        title="Segmentos"
        description="Cada segmento define schema.org, rótulo das ofertas e um pacote de conteúdo usado para montar demonstrações coerentes."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {SEGMENT_LIST.map((segment) => {
          const templates = getTemplatesBySegment(segment.id);
          const sections = getSectionsBySegment(segment.id);
          const pack = getContentPack(segment.id);

          return (
            <Card key={segment.id} className="flex flex-col p-5">
              <div className="flex items-start gap-3.5">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] text-white"
                  style={{ backgroundColor: segment.accent }}
                >
                  <Icon name={segment.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold tracking-tight">{segment.name}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-ink-faint">
                    {segment.description}
                  </p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4 text-center">
                <Stat label="Templates" value={templates.length} />
                <Stat label="Componentes" value={sections.length} />
                <Stat label="Itens prontos" value={pack.offers.length + pack.faq.length} />
              </dl>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <Tag>schema.org: {segment.schemaType}</Tag>
                <Tag>Ofertas: {segment.offerLabel}</Tag>
              </div>

              <Link
                href={`/novo?segmento=${segment.id}`}
                className="mt-5 flex items-center justify-between rounded-[10px] bg-line-soft px-3.5 py-2.5 text-[0.8125rem] font-medium transition-colors hover:bg-line"
              >
                Criar projeto neste segmento
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Card>
          );
        })}
      </div>

      <Card className="p-5">
        <h2 className="text-sm font-semibold">Adicionar um novo segmento</h2>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
          Novos segmentos (barbearia, academia, advocacia, imobiliaria...) são adicionados
          em código, sem mexer nos componentes: registre o segmento em{' '}
          <code className="rounded bg-line-soft px-1 py-0.5">
            src/site/registry/segments.ts
          </code>
          , escreva o pacote de conteúdo em{' '}
          <code className="rounded bg-line-soft px-1 py-0.5">
            src/lib/content/packs.ts
          </code>{' '}
          e crie os templates combinando componentes que já existem em{' '}
          <code className="rounded bg-line-soft px-1 py-0.5">
            src/site/registry/templates.ts
          </code>
          .
        </p>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dd className="text-lg font-semibold tabular-nums">{value}</dd>
      <dt className="text-[0.6875rem] text-ink-faint">{label}</dt>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md bg-line-soft px-2 py-1 text-[0.6875rem] text-ink-soft">
      {children}
    </span>
  );
}
