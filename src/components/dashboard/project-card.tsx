'use client';

import { useConfirm } from '@/components/ui/confirm';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  Copy,
  Download,
  Ellipsis,
  ExternalLink,
  Pencil,
  Star,
  Trash2,
} from 'lucide-react';
import type { ProjectSummary } from '@/types/project';
import { getStatusMeta } from '@/types/project';
import { getSegment } from '@/site/registry/segments';
import { getTemplate } from '@/site/registry/templates';
import { cn, formatRelative } from '@/lib/utils';
import {
  deleteProject,
  duplicateProjectRequest,
  exportUrl,
  patchProject,
} from '@/lib/projects/client';
import { Badge } from '@/components/ui/surfaces';

export function ProjectCard({ project }: { project: ProjectSummary }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const confirm = useConfirm();
  const [favorite, setFavorite] = useState(project.favorite);
  const status = getStatusMeta(project.status);
  const segment = getSegment(project.segment);
  const template = getTemplate(project.templateId);

  async function toggleFavorite() {
    const next = !favorite;
    setFavorite(next);
    try {
      await patchProject(project.id, { favorite: next });
      router.refresh();
    } catch {
      setFavorite(!next);
    }
  }

  async function duplicate() {
    setBusy(true);
    try {
      const copy = await duplicateProjectRequest(project.id);
      router.push(`/builder/${copy.id}`);
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    const ok = await confirm({
      title: `Excluir "${project.name}"?`,
      confirmLabel: 'Excluir projeto',
      tone: 'danger',
    });
    if (!ok) return;
    setBusy(true);
    try {
      await deleteProject(project.id);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <article
      className={cn(
        'group relative flex min-w-0 flex-col rounded-panel border border-line bg-panel shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-pop',
        busy && 'pointer-events-none opacity-60',
      )}
    >
      <Link
        href={`/builder/${project.id}`}
        className="flex items-start gap-3.5 p-4 pb-3"
        aria-label={`Abrir ${project.name}`}
      >
        <span
          className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-[10px] text-sm font-bold text-white"
          style={{ backgroundColor: project.primary }}
        >
          {project.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.logo}
              alt=""
              className="h-full w-full bg-white object-contain p-1"
            />
          ) : (
            project.name.slice(0, 2).toUpperCase()
          )}
        </span>
        <div className="min-w-0 flex-1 pr-16">
          <h3 className="truncate text-sm font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-0.5 truncate text-xs text-ink-faint">
            {segment.name}
            {project.city ? ` · ${project.city}` : ''}
          </p>
        </div>
      </Link>

      <div className="mt-auto flex items-center gap-2 px-4 pt-1 pb-3.5">
        <Badge className={cn('ring-inset', status.className)}>{status.label}</Badge>
        {template ? (
          <span className="min-w-0 truncate text-[0.6875rem] text-ink-faint">{template.name}</span>
        ) : null}
        <span className="ml-auto shrink-0 text-[0.6875rem] text-ink-faint">
          {formatRelative(project.updatedAt)}
        </span>
      </div>

      <div className="absolute top-3.5 right-3 flex items-center gap-0.5">
        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={favorite ? 'Remover dos favoritos' : 'Marcar como favorito'}
          aria-pressed={favorite}
          className={cn(
            'grid h-7.5 w-7.5 place-items-center rounded-lg transition-colors',
            favorite
              ? 'text-amber-500'
              : 'text-ink-faint opacity-0 group-hover:opacity-100 hover:bg-line-soft focus-visible:opacity-100',
          )}
        >
          <Star className="h-4 w-4" fill={favorite ? 'currentColor' : 'none'} />
        </button>

        <Menu
          projectId={project.id}
          slug={project.slug}
          onDuplicate={duplicate}
          onDelete={remove}
        />
      </div>
    </article>
  );
}

function Menu({
  projectId,
  slug,
  onDuplicate,
  onDelete,
}: {
  projectId: string;
  slug: string;
  onDuplicate: () => void;
  onDelete: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Mais ações"
        aria-expanded={open}
        className="grid h-7.5 w-7.5 place-items-center rounded-lg text-ink-faint opacity-0 transition-colors group-hover:opacity-100 hover:bg-line-soft hover:text-ink focus-visible:opacity-100 data-[open=true]:opacity-100"
        data-open={open}
      >
        <Ellipsis className="h-4 w-4" />
      </button>

      {open ? (
        <div className="animate-panel-in absolute top-9 right-0 z-20 w-48 overflow-hidden rounded-[10px] border border-line bg-panel py-1 shadow-pop">
          <MenuLink href={`/builder/${projectId}`} icon={<Pencil className="h-4 w-4" />}>
            Editar
          </MenuLink>
          <MenuLink
            href={`/preview/${slug}`}
            icon={<ExternalLink className="h-4 w-4" />}
            external
          >
            Abrir preview
          </MenuLink>
          <MenuLink href={exportUrl(projectId)} icon={<Download className="h-4 w-4" />} download>
            Exportar ZIP
          </MenuLink>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onDuplicate();
            }}
            className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-[0.8125rem] text-ink-soft hover:bg-line-soft hover:text-ink"
          >
            <Copy className="h-4 w-4" />
            Duplicar
          </button>
          <div className="my-1 h-px bg-line" />
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
            className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-[0.8125rem] text-red-600 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
            Excluir
          </button>
        </div>
      ) : null}
    </div>
  );
}

function MenuLink({
  href,
  icon,
  children,
  external,
  download,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  external?: boolean;
  download?: boolean;
}) {
  const className =
    'flex w-full items-center gap-2.5 px-3 py-2 text-left text-[0.8125rem] text-ink-soft hover:bg-line-soft hover:text-ink';

  if (external || download) {
    return (
      <a
        href={href}
        className={className}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        download={download}
      >
        {icon}
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {icon}
      {children}
    </Link>
  );
}
