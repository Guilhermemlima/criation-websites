// Copia os projetos salvos localmente (data/projects/*.json) para o Supabase.
// Uso: npm run db:import   (lê as credenciais de .env.local)
//
// É seguro rodar mais de uma vez: usa upsert pelo id.

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

if (!url || !key) {
  console.error('Defina SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY em .env.local');
  process.exit(1);
}

const db = createClient(url, key, { auth: { persistSession: false } });
const dir = path.join(process.cwd(), 'data', 'projects');

let files = [];
try {
  files = (await readdir(dir)).filter((f) => f.endsWith('.json'));
} catch {
  console.log('Nenhum projeto local encontrado em data/projects.');
  process.exit(0);
}

let ok = 0;
for (const file of files) {
  const project = JSON.parse(await readFile(path.join(dir, file), 'utf8'));
  const { error } = await db.from('projects').upsert(
    {
      id: project.id,
      slug: project.slug,
      name: project.name,
      client: project.client ?? '',
      segment: project.segment,
      template_id: project.templateId,
      status: project.status,
      favorite: Boolean(project.favorite),
      revision: project.revision ?? 1,
      site: project.site,
      created_at: project.createdAt,
      updated_at: project.updatedAt,
    },
    { onConflict: 'id' },
  );
  if (error) {
    console.error(`✗ ${project.name}: ${error.message}`);
  } else {
    ok += 1;
    console.log(`✓ ${project.name}`);
  }
}

console.log(`\n${ok} de ${files.length} projetos importados.`);
if (ok < files.length) process.exit(1);
