import Link from 'next/link';
import {
  ArrowRight,
  Blocks,
  LayoutTemplate,
  PanelsTopLeft,
  Plus,
  Shapes,
  Star,
} from 'lucide-react';
import { projectStore } from '@/lib/projects/store';
import { TEMPLATES } from '@/site/registry/templates';
import { SECTION_LIST } from '@/site/registry/sections';
import { SEGMENT_LIST } from '@/site/registry/segments';
import { ProjectCard } from '@/components/dashboard/project-card';
import { ButtonLink } from '@/components/ui/button';
import { Card, EmptyState, PageHeader, SectionLabel } from '@/components/ui/surfaces';
import { Icon } from '@/site/ui/Icon';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const projects = await projectStore.list();
  const favorites = projects.filter((p) => p.favorite).slice(0, 3);
  const recent = projects.slice(0, 6);
  const demos = projects.filter((p) => p.status === 'demo').length;

  const stats = [
    { label: 'Projetos', value: projects.length, icon: PanelsTopLeft, href: '/projetos' },
    { label: 'Templates', value: TEMPLATES.length, icon: LayoutTemplate, href: '/templates' },
    { label: 'Segmentos', value: SEGMENT_LIST.length, icon: Shapes, href: '/segmentos' },
    { label: 'Componentes', value: SECTION_LIST.length, icon: Blocks, href: '/componentes' },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Dashboard"
        description={
          projects.length
            ? `${projects.length} projeto${projects.length > 1 ? 's' : ''} no ateliê · ${demos} em demonstração`
            : 'Crie a primeira demonstração e valide a arquitetura em poucos minutos.'
        }
        action={
          <ButtonLink href="/novo">
            <Plus className="h-4 w-4" />
            Novo projeto
          </ButtonLink>
        }
      />

      <section aria-label="Resumo">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-panel border border-line bg-panel p-4 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-pop"
            >
              <div className="flex items-center justify-between">
                <stat.icon className="h-4.5 w-4.5 text-ink-faint" strokeWidth={1.75} />
                <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-ink-faint opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </div>
              <p className="mt-4 text-2xl font-semibold tracking-tight tabular-nums">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-ink-faint">{stat.label}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Começar por segmento" className="flex flex-col gap-3">
        <SectionLabel>Começar uma demonstração</SectionLabel>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {SEGMENT_LIST.map((segment) => (
            <Link
              key={segment.id}
              href={`/novo?segmento=${segment.id}`}
              className="group flex items-center gap-3 rounded-panel border border-line bg-panel p-3.5 shadow-card transition-all hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-pop"
            >
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-white"
                style={{ backgroundColor: segment.accent }}
              >
                <Icon name={segment.icon} className="h-4.5 w-4.5" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[0.8125rem] font-medium">
                  {segment.name}
                </span>
                <span className="block text-[0.6875rem] text-ink-faint">
                  2 templates
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {favorites.length ? (
        <section aria-label="Favoritos" className="flex flex-col gap-3">
          <SectionLabel>
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-3 w-3" fill="currentColor" />
              Favoritos
            </span>
          </SectionLabel>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      ) : null}

      <section aria-label="Projetos recentes" className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <SectionLabel>Projetos recentes</SectionLabel>
          {projects.length > 6 ? (
            <Link
              href="/projetos"
              className="text-xs font-medium text-ink-soft hover:text-ink"
            >
              Ver todos
            </Link>
          ) : null}
        </div>

        {recent.length ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<PanelsTopLeft className="h-5 w-5" />}
            title="Nenhum projeto ainda"
            description="Informe os dados do cliente, escolha um template e o sistema monta a demonstração."
            action={
              <ButtonLink href="/novo">
                <Plus className="h-4 w-4" />
                Criar primeiro projeto
              </ButtonLink>
            }
          />
        )}
      </section>

      <Card className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold">Biblioteca atual</h2>
          <p className="mt-1 text-xs text-ink-soft">
            {SECTION_LIST.length} componentes de seção combináveis em {TEMPLATES.length}{' '}
            templates. Novos templates nascem de combinacao, sem código novo.
          </p>
        </div>
        <ButtonLink href="/componentes" variant="secondary" size="sm">
          Ver biblioteca
        </ButtonLink>
      </Card>
    </div>
  );
}
