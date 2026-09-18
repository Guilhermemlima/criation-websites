import { Plus } from 'lucide-react';
import { projectStore } from '@/lib/projects/store';
import { ProjectList } from '@/components/dashboard/project-list';
import { ButtonLink } from '@/components/ui/button';
import { PageHeader } from '@/components/ui/surfaces';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Projetos' };

export default async function ProjectsPage() {
  const projects = await projectStore.list();

  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        title="Projetos"
        description="Todas as demonstrações e sites em andamento."
        action={
          <ButtonLink href="/novo">
            <Plus className="h-4 w-4" />
            Novo projeto
          </ButtonLink>
        }
      />
      <ProjectList projects={projects} />
    </div>
  );
}
