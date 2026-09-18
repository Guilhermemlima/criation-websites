import { NextResponse } from 'next/server';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { uid } from '@/lib/utils';

const ALLOWED: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/svg+xml': 'svg',
  'image/gif': 'gif',
};

const MAX_BYTES = 6 * 1024 * 1024;

/** Recebe uma imagem e grava em public/uploads/<projeto>/. */
export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get('file');
  const projectId = String(form.get('projectId') || 'shared').replace(
    /[^a-zA-Z0-9_-]/g,
    '',
  );

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Arquivo ausente.' }, { status: 400 });
  }

  const ext = ALLOWED[file.type];
  if (!ext) {
    return NextResponse.json(
      { error: 'Formato não suportado. Use PNG, JPG, WEBP, AVIF, GIF ou SVG.' },
      { status: 415 },
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: 'Imagem muito grande. O limite e 6 MB.' },
      { status: 413 },
    );
  }

  const dir = path.join(process.cwd(), 'public', 'uploads', projectId || 'shared');
  await fs.mkdir(dir, { recursive: true });

  const filename = `${uid('img')}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(dir, filename), buffer);

  const url = `/uploads/${projectId || 'shared'}/${filename}`;
  return NextResponse.json({ url });
}
