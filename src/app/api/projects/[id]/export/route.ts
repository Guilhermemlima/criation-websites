import { projectStore } from '@/lib/projects/store';
import { exportProjectZip } from '@/lib/export/exporter';
import { slugify } from '@/lib/utils';

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { id } = await params;
  const project = await projectStore.get(id);
  if (!project) {
    return new Response(JSON.stringify({ error: 'Projeto não encontrado.' }), {
      status: 404,
      headers: { 'content-type': 'application/json' },
    });
  }

  const zip = await exportProjectZip(project);
  const filename = `${slugify(project.slug || project.name) || 'site'}.zip`;

  return new Response(zip as unknown as BodyInit, {
    headers: {
      'content-type': 'application/zip',
      'content-disposition': `attachment; filename="${filename}"`,
      'content-length': String(zip.byteLength),
    },
  });
}
