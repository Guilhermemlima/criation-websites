import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projectStore } from '@/lib/projects/store';
import { Builder } from '@/components/builder/builder';

export const dynamic = 'force-dynamic';

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const project = await projectStore.get(id);
  return { title: project ? `Editar ${project.name}` : 'Editor' };
}

export default async function BuilderPage({ params }: Params) {
  const { id } = await params;
  const project = await projectStore.get(id);
  if (!project) notFound();

  return <Builder project={project} />;
}
