import { NextResponse } from 'next/server';
import { projectStore, uniqueSlug } from '@/lib/projects/store';
import { duplicateProject } from '@/lib/projects/factory';

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  const { id } = await params;
  const source = await projectStore.get(id);
  if (!source) {
    return NextResponse.json({ error: 'Projeto não encontrado.' }, { status: 404 });
  }

  let name: string | undefined;
  try {
    const body = (await request.json()) as { name?: string };
    name = body?.name;
  } catch {
    // Corpo opcional.
  }

  const copy = duplicateProject(source, name);
  copy.slug = await uniqueSlug(copy.slug);
  const saved = await projectStore.save(copy);

  return NextResponse.json({ project: saved }, { status: 201 });
}
