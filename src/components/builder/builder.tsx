'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CircleAlert,
  CloudUpload,
  Eye,
  Layers,
  Loader2,
  Monitor,
  Palette,
  PencilLine,
  Redo2,
  Settings,
  Type,
  Undo2,
} from 'lucide-react';
import type { Project } from '@/types/project';
import { Button } from '@/components/ui/button';
import { ConfirmProvider } from '@/components/ui/confirm';
import { cn } from '@/lib/utils';
import { useBuilder, type SaveState } from './use-builder';
import { PanelContent } from './panel-content';
import { PanelDesign } from './panel-design';
import { PanelSections } from './panel-sections';
import { PanelSettings } from './panel-settings';
import { PreviewFrame, type Device } from './preview-frame';

const TABS = [
  { id: 'content', label: 'Conteúdo', icon: Type },
  { id: 'design', label: 'Design', icon: Palette },
  { id: 'sections', label: 'Seções', icon: Layers },
  { id: 'settings', label: 'Config', icon: Settings },
] as const;

type TabId = (typeof TABS)[number]['id'];

export function Builder({ project }: { project: Project }) {
  return (
    <ConfirmProvider>
      <BuilderShell project={project} />
    </ConfirmProvider>
  );
}

function BuilderShell({ project }: { project: Project }) {
  const builder = useBuilder(project);
  const [tab, setTab] = useState<TabId>('content');
  const [device, setDevice] = useState<Device>('desktop');
  /** Desktop: painel pode ser escondido para ver só o site. */
  const [panelOpen, setPanelOpen] = useState(true);
  /**
   * Abaixo de 1024px não cabem painel e preview lado a lado:
   * um alternador mostra um de cada vez, cada um com a altura inteira.
   */
  const [pane, setPane] = useState<'edit' | 'view'>('edit');

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-canvas">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line bg-panel px-3 sm:gap-3">
        <Link
          href="/projetos"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-line text-ink-soft transition-colors hover:bg-line-soft"
          aria-label="Voltar para projetos"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>

        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.8125rem] font-semibold tracking-tight">
            {builder.meta.name}
          </p>
          <p className="hidden truncate text-[0.6875rem] text-ink-faint sm:block">
            {builder.site.company.city || 'Sem cidade'} ·{' '}
            <span className="font-mono">/preview/{builder.savedSlug}</span>
          </p>
        </div>

        <div
          className="flex items-center gap-0.5 rounded-[10px] bg-line-soft p-0.5 lg:hidden"
          role="group"
          aria-label="Alternar entre edição e visualização"
        >
          {(
            [
              { id: 'edit', label: 'Editar', icon: PencilLine },
              { id: 'view', label: 'Ver site', icon: Eye },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPane(item.id)}
              aria-pressed={pane === item.id}
              className={cn(
                'flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors',
                pane === item.id ? 'bg-panel text-ink shadow-card' : 'text-ink-faint',
              )}
            >
              <item.icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center">
          <button
            type="button"
            onClick={builder.undo}
            disabled={!builder.canUndo}
            title="Desfazer (Ctrl+Z)"
            aria-label="Desfazer"
            className="grid h-9 w-9 place-items-center rounded-lg text-ink-soft transition-colors hover:bg-line-soft hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <Undo2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={builder.redo}
            disabled={!builder.canRedo}
            title="Refazer (Ctrl+Shift+Z)"
            aria-label="Refazer"
            className="grid h-9 w-9 place-items-center rounded-lg text-ink-soft transition-colors hover:bg-line-soft hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <Redo2 className="h-4 w-4" />
          </button>
        </div>

        <SaveIndicator state={builder.saveState} onRetry={() => void builder.saveNow()} />

        <Button
          variant="secondary"
          size="sm"
          className="hidden lg:inline-flex"
          onClick={() => setPanelOpen((v) => !v)}
        >
          <Monitor className="h-3.5 w-3.5" />
          {panelOpen ? 'Só o site' : 'Mostrar painel'}
        </Button>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside
          className={cn(
            'min-h-0 w-full shrink-0 flex-col bg-panel lg:w-[21rem] lg:border-r lg:border-line',
            pane === 'edit' ? 'flex' : 'hidden',
            panelOpen ? 'lg:flex' : 'lg:hidden',
          )}
        >
          <nav className="flex shrink-0 border-b border-line" aria-label="Seções do editor">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                aria-current={tab === item.id ? 'page' : undefined}
                className={cn(
                  'relative flex flex-1 flex-col items-center gap-1 py-2.5 text-[0.6875rem] font-medium transition-colors',
                  tab === item.id
                    ? 'text-ink'
                    : 'text-ink-faint hover:bg-line-soft/60 hover:text-ink-soft',
                )}
              >
                <item.icon className="h-4 w-4" strokeWidth={1.75} />
                {item.label}
                {tab === item.id ? (
                  <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-ink" />
                ) : null}
              </button>
            ))}
          </nav>

          <div className="scroll-slim min-h-0 flex-1 overflow-y-auto">
            {tab === 'content' ? <PanelContent builder={builder} /> : null}
            {tab === 'design' ? <PanelDesign builder={builder} /> : null}
            {tab === 'sections' ? <PanelSections builder={builder} /> : null}
            {tab === 'settings' ? <PanelSettings builder={builder} /> : null}
          </div>
        </aside>

        {/* O preview continua montado mesmo escondido: não perde a rolagem nem recarrega. */}
        <div
          className={cn(
            'min-h-0 min-w-0 flex-1 flex-col',
            pane === 'view' ? 'flex' : 'hidden',
            'lg:flex',
          )}
        >
          <PreviewFrame
            projectId={builder.projectId}
            site={builder.site}
            device={device}
            onDeviceChange={setDevice}
          />
        </div>
      </div>
    </div>
  );
}

function SaveIndicator({ state, onRetry }: { state: SaveState; onRetry: () => void }) {
  const map = {
    idle: { label: 'Sincronizado', icon: Check, className: 'text-ink-faint' },
    dirty: { label: 'Alterações pendentes', icon: CloudUpload, className: 'text-ink-faint' },
    saving: { label: 'Salvando...', icon: Loader2, className: 'text-ink-faint' },
    saved: { label: 'Salvo', icon: Check, className: 'text-emerald-600' },
    error: { label: 'Falha ao salvar — tentar de novo', icon: CircleAlert, className: 'text-red-600' },
  } as const;

  const current = map[state];
  const content = (
    <>
      <current.icon className={cn('h-3.5 w-3.5 shrink-0', state === 'saving' && 'animate-spin')} />
      <span className="hidden md:inline">{current.label}</span>
    </>
  );
  const className = cn(
    'flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[0.6875rem] font-medium',
    current.className,
  );

  if (state === 'error') {
    return (
      <button type="button" onClick={onRetry} className={cn(className, 'hover:bg-red-50')}>
        {content}
      </button>
    );
  }

  return (
    <span className={className} role="status" aria-live="polite" title={current.label}>
      {content}
    </span>
  );
}
