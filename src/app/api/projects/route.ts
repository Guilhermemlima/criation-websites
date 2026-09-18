import { NextResponse } from 'next/server';
import { projectStore, uniqueSlug } from '@/lib/projects/store';
import { createProject } from '@/lib/projects/factory';
import type { CreateProjectInput } from '@/types/project';
import { isSegmentId } from '@/site/registry/segments';
import { getTemplate } from '@/site/registry/templates';

export async function GET() {
  const projects = await projectStore.list();
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  let input: CreateProjectInput;
  try {
    input = (await request.json()) as CreateProjectInput;
  } catch {
    return NextResponse.json({ error: 'JSON inválido.' }, { status: 400 });
  }

  if (!input?.segment || !isSegmentId(input.segment)) {
    return NextResponse.json({ error: 'Segmento inválido.' }, { status: 400 });
  }
  if (!input.templateId || !getTemplate(input.templateId)) {
    return NextResponse.json({ error: 'Template inválido.' }, { status: 400 });
  }
  if (!input.company?.name?.trim()) {
    return NextResponse.json(
      { error: 'Informe o nome da empresa.' },
      { status: 400 },
    );
  }

  const project = createProject(input);
  project.slug = await uniqueSlug(project.slug);
  const saved = await projectStore.save(project);

  return NextResponse.json({ project: saved }, { status: 201 });
}
