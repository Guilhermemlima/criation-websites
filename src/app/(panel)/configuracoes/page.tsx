import { FolderOpen, Image as ImageIcon, Sparkles } from 'lucide-react';
import { PRESET_LIST } from '@/site/theme/presets';
import { projectStore } from '@/lib/projects/store';
import { Card, PageHeader, SectionLabel } from '@/components/ui/surfaces';

export const metadata = { title: 'Configurações' };

export const dynamic = 'force-dynamic';

export default function SettingsPage() {
  const storage = projectStore.kind;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Configurações"
        description="Como esta versão do Koda guarda e gera os projetos."
      />

      <section className="grid gap-3 lg:grid-cols-3">
        <InfoCard
          icon={<FolderOpen className="h-4.5 w-4.5" />}
          title="Armazenamento"
          value={storage === 'supabase' ? 'Supabase (Postgres)' : 'Arquivos locais'}
        >
          {storage === 'supabase' ? (
            <>
              Projetos na tabela <Code>projects</Code> do Supabase. Para usar arquivos
              locais, remova <Code>SUPABASE_URL</Code> do <Code>.env.local</Code>.
            </>
          ) : (
            <>
              Projetos em <Code>data/projects/</Code>. Para usar o Supabase, defina{' '}
              <Code>SUPABASE_URL</Code> e <Code>SUPABASE_SERVICE_ROLE_KEY</Code> (veja{' '}
              <Code>.env.example</Code>).
            </>
          )}
        </InfoCard>

        <InfoCard
          icon={<ImageIcon className="h-4.5 w-4.5" />}
          title="Imagens"
          value="Locais por projeto"
        >
          Uploads vao para <Code>public/uploads/&lt;projeto&gt;/</Code> e são copiados para
          dentro do ZIP na exportação.
        </InfoCard>

        <InfoCard
          icon={<Sparkles className="h-4.5 w-4.5" />}
          title="Geração de conteúdo"
          value="Local (sem IA)"
        >
          O gerador atual monta textos a partir dos pacotes de conteúdo de cada segmento.
          A integração com IA ainda não foi implementada.
        </InfoCard>
      </section>

      <section className="flex flex-col gap-3">
        <SectionLabel>Presets visuais</SectionLabel>
        <p className="-mt-1 text-xs text-ink-soft">
          Presets alteram tipografia, raio, sombra, espacamento e estilo dos botoes — não
          apenas cores. Podem ser trocados a qualquer momento dentro do builder.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PRESET_LIST.map((preset) => (
            <Card key={preset.id} className="overflow-hidden">
              <div
                className="flex h-20 items-end gap-1.5 p-3"
                style={{ backgroundColor: preset.suggestedPalette.background }}
              >
                {(['primary', 'accent', 'secondary'] as const).map((key) => (
                  <span
                    key={key}
                    className="h-7 flex-1"
                    style={{
                      backgroundColor: preset.suggestedPalette[key],
                      borderRadius: preset.radius,
                      boxShadow: preset.shadow,
                    }}
                  />
                ))}
              </div>
              <div className="border-t border-line p-3.5">
                <p className="text-[0.8125rem] font-medium">{preset.name}</p>
                <p className="mt-1 text-[0.6875rem] leading-relaxed text-ink-faint">
                  {preset.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Card className="p-5">
        <h2 className="text-sm font-semibold">Ainda não disponível</h2>
        <ul className="mt-2.5 flex flex-col gap-1.5 text-xs text-ink-soft">
          <li>· Histórico de versões salvo (desfazer/refazer já funciona durante a edição)</li>
          <li>· Publicação de demonstrações em domínio próprio</li>
          <li>· Contas de usuário e login</li>
          <li>· Geração de textos por IA</li>
        </ul>
      </Card>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  value,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="flex flex-col p-5">
      <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-line-soft text-ink-soft">
        {icon}
      </span>
      <h2 className="mt-4 text-[0.8125rem] font-semibold">{title}</h2>
      <p className="mt-0.5 text-sm font-medium text-brand">{value}</p>
      <p className="mt-2.5 text-xs leading-relaxed text-ink-faint">{children}</p>
    </Card>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-line-soft px-1 py-0.5 text-[0.6875rem]">{children}</code>
  );
}
