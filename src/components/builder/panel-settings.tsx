'use client';

import { useConfirm } from '@/components/ui/confirm';
import { useState } from 'react';
import { Copy, Download, ExternalLink, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { PROJECT_STATUSES } from '@/types/project';
import { buildSeo } from '@/lib/content/generator';
import {
  deleteProject,
  duplicateProjectRequest,
  exportUrl,
} from '@/lib/projects/client';
import { Button } from '@/components/ui/button';
import { Field, Input, Select, Textarea } from '@/components/ui/field';
import { PanelGroup } from './panel-group';
import { slugify, slugifyDraft } from '@/lib/utils';
import type { BuilderApi } from './use-builder';

export function PanelSettings({ builder }: { builder: BuilderApi }) {
  const router = useRouter();
  const { site, meta, projectId } = builder;
  const [busy, setBusy] = useState(false);
  const confirm = useConfirm();

  return (
    <div className="flex flex-col">
      <PanelGroup title="Projeto" defaultOpen>
        <Field label="Nome do projeto">
          <Input
            value={meta.name}
            onChange={(e) => builder.updateMeta({ name: e.target.value })}
          />
        </Field>

        <Field
          label="Endereço do preview"
          help={`Link público: /preview/${builder.savedSlug}`}
        >
          <Input
            value={meta.slug}
            onChange={(e) => builder.updateMeta({ slug: slugifyDraft(e.target.value) })}
            onBlur={(e) => {
              const clean = slugify(e.target.value);
              if (clean && clean !== meta.slug) builder.updateMeta({ slug: clean });
            }}
            spellCheck={false}
          />
        </Field>

        <Field label="Status">
          <Select
            value={meta.status}
            onChange={(e) =>
              builder.updateMeta({
                status: e.target.value as (typeof PROJECT_STATUSES)[number]['id'],
              })
            }
          >
            {PROJECT_STATUSES.map((status) => (
              <option key={status.id} value={status.id}>
                {status.label}
              </option>
            ))}
          </Select>
        </Field>
      </PanelGroup>

      <PanelGroup title="SEO" defaultOpen>
        <Field label="Title" help={`${site.seo.title.length} caracteres (ideal até 60)`}>
          <Input
            value={site.seo.title}
            onChange={(e) => builder.setSeo({ title: e.target.value })}
          />
        </Field>
        <Field
          label="Meta description"
          help={`${site.seo.description.length} caracteres (ideal até 160)`}
        >
          <Textarea
            value={site.seo.description}
            onChange={(e) => builder.setSeo({ description: e.target.value })}
          />
        </Field>
        <Field label="Palavras-chave" help="Separadas por vírgula.">
          <Input
            value={site.seo.keywords.join(', ')}
            onChange={(e) =>
              builder.setSeo({
                keywords: e.target.value
                  .split(',')
                  .map((k) => k.trim())
                  .filter(Boolean),
              })
            }
          />
        </Field>
        <Field label="Tipo schema.org" help="Dados estruturados injetados na página.">
          <Select
            value={site.seo.schemaType}
            onChange={(e) =>
              builder.setSeo({ schemaType: e.target.value as typeof site.seo.schemaType })
            }
          >
            {['Restaurant', 'MedicalBusiness', 'LocalBusiness', 'Store', 'Organization'].map(
              (type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ),
            )}
          </Select>
        </Field>
        <Button
          variant="ghost"
          size="sm"
          className="justify-center"
          onClick={() => builder.setSeo(buildSeo(site.template.segment, site.company))}
        >
          Regerar SEO a partir dos dados
        </Button>
      </PanelGroup>

      <PanelGroup title="Projeto final" defaultOpen>
        <a
          href={exportUrl(projectId)}
          download
          className="flex h-9.5 items-center justify-center gap-2 rounded-[10px] bg-ink text-sm font-medium text-white transition-colors hover:bg-ink/90"
        >
          <Download className="h-4 w-4" />
          Exportar projeto (ZIP)
        </a>
        <p className="text-[0.6875rem] leading-relaxed text-ink-faint">
          Gera um projeto Next.js completo e independente: componentes, tema, imagens e o{' '}
          <code className="rounded bg-line-soft px-1">site-data.json</code>. Roda com{' '}
          <code className="rounded bg-line-soft px-1">npm install &amp;&amp; npm run dev</code>.
        </p>

        <a
          href={`/preview/${builder.savedSlug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-9.5 items-center justify-center gap-2 rounded-[10px] border border-line text-sm font-medium transition-colors hover:bg-line-soft"
        >
          <ExternalLink className="h-4 w-4" />
          Abrir modo apresentação
        </a>
      </PanelGroup>

      <div className="flex flex-col gap-2 p-4">
        <Button
          variant="secondary"
          size="sm"
          disabled={busy}
          className="justify-center"
          onClick={async () => {
            setBusy(true);
            try {
              await builder.saveNow();
              const copy = await duplicateProjectRequest(projectId);
              router.push(`/builder/${copy.id}`);
            } finally {
              setBusy(false);
            }
          }}
        >
          <Copy className="h-3.5 w-3.5" />
          Duplicar projeto
        </Button>

        <Button
          variant="danger"
          size="sm"
          disabled={busy}
          className="justify-center"
          onClick={async () => {
            const ok = await confirm({
              title: `Excluir "${meta.name}"?`,
              confirmLabel: 'Excluir projeto',
              tone: 'danger',
            });
            if (!ok) return;
            setBusy(true);
            try {
              await deleteProject(projectId);
              router.push('/projetos');
            } finally {
              setBusy(false);
            }
          }}
        >
          <Trash2 className="h-3.5 w-3.5" />
          Excluir projeto
        </Button>
      </div>
    </div>
  );
}
