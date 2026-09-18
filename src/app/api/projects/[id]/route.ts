import { NextResponse } from 'next/server';
import { projectStore, uniqueSlug } from '@/lib/projects/store';
import type { Project, ProjectStatus } from '@/types/project';
import type { SiteData } from '@/site/types';
import { slugify } from '@/lib/utils';

type Params = { params: Promise<{ id: string }> };

interface PatchBody {
  name?: string;
  client?: string;
  status?: ProjectStatus;
  favorite?: boolean;
  slug?: string;
  templateId?: string;
  site?: SiteData;
}

export async function GET(_request: Request, { params }: Params) {
  const { id } = await params;
  const project = await projectStore.get(id);
  if (!project) {
    return NextResponse.json({ error: 'Projeto não encontrado.' }, { status: 404 });
  }
  return NextResponse.json({ project });
}

export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params;
  const current = await projectStore.get(id);
  if (!current) {
    return NextResponse.json({ error: 'Projeto não encontrado.' }, { status: 404 });
  }

  let body: PatchBody;
  try {
    body = (await request.json()) as PatchBody;
  } catch {
    return NextResponse.json({ error: 'JSON inválido.' }, { status: 400 });
  }

  const next: Project = { ...current };

  if (typeof body.name === 'string' && body.name.trim()) next.name = body.name.trim();
  if (typeof body.client === 'string') next.client = body.client.trim();
  if (typeof body.status === 'string') next.status = body.status;
  if (typeof body.favorite === 'boolean') next.favorite = body.favorite;
  if (typeof body.templateId === 'string') next.templateId = body.templateId;
  if (body.site) {
    next.site = body.site;
    next.segment = body.site.template.segment;
    next.templateId = body.site.template.id;
  }
  if (typeof body.slug === 'string' && body.slug.trim()) {
    const base = slugify(body.slug) || current.slug;
    next.slug = base === current.slug ? base : await uniqueSlug(base, current.id);
  }

  const saved = await projectStore.save(next);
  return NextResponse.json({ project: saved });
}

export async function DELETE(_request: Request, { params }: Params) {
  const { id } = await params;
  const removed = await projectStore.remove(id);
  if (!removed) {
    return NextResponse.json({ error: 'Projeto não encontrado.' }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
